require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const authRoutes = require("./auth");

const app = express();
const Groq = require("groq-sdk");
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.use(cors());
app.use(express.json());

// Auth Routes
app.use("/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("CampusWallet Backend Running 🚀");
});

// Test Secret Route
app.get("/test-secret", (req, res) => {
  res.send(process.env.JWT_SECRET);
});

// Add Expense API
app.post("/expenses", (req, res) => {

  const {
    user_id,
    title,
    amount,
    category,
    payment_method,
    expense_date
  } = req.body;

  const sql = `
    INSERT INTO expenses
    (user_id, title, amount, category, payment_method, expense_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      user_id,
      title,
      amount,
      category,
      payment_method,
      expense_date
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        message: "Expense Added Successfully"
      });

    }
  );

});

// Update Expense API
app.put("/expenses/:id", (req, res) => {

  const { id } = req.params;

  const {
    title,
    amount,
    category,
    payment_method,
    expense_date
  } = req.body;

  const sql = `
    UPDATE expenses
    SET
      title = ?,
      amount = ?,
      category = ?,
      payment_method = ?,
      expense_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title,
      amount,
      category,
      payment_method,
      expense_date,
      id
    ],
    (err) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        message: "Expense Updated Successfully"
      });

    }
  );

});

// Delete Expense API
app.delete("/expenses/:id", (req, res) => {

  const { id } = req.params;

  const sql = `
    DELETE FROM expenses
    WHERE id = ?
  `;

  db.query(sql, [id], (err) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json({
      message: "Expense Deleted Successfully"
    });

  });

});
// Get Expenses API
app.get("/expenses/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT *
    FROM expenses
    WHERE user_id = ?
    ORDER BY expense_date DESC
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(result);

  });

});

// Get Wallet API
app.get("/wallet/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT available_balance, savings_balance
    FROM wallet
    WHERE user_id = ?
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    if (result.length === 0) {
      return res.json({
        available_balance: 0,
        savings_balance: 0
      });
    }

    res.json(result[0]);

  });

});


// Transfer Money to Savings
app.post("/wallet/save", (req, res) => {

  const { userId, amount } = req.body;

  const sql = `
    UPDATE wallet
    SET
      available_balance = available_balance - ?,
      savings_balance = savings_balance + ?
    WHERE user_id = ?
      AND available_balance >= ?
  `;

  db.query(sql, [amount, amount, userId, amount], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.json({
        success: false,
        message: "Insufficient Balance"
      });
    }

    res.json({
      success: true,
      message: "Money Added To Savings"
    });

  });

});

// Get Savings Goal API
app.get("/goal/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT goal_amount
    FROM savings_goal
    WHERE user_id = ?
    LIMIT 1
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    if (result.length === 0) {
      return res.json({
        goal_amount: 0
      });
    }

    res.json(result[0]);

  });

});

// Dashboard Summary API
app.get("/dashboard/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT
      IFNULL((SELECT SUM(amount)
              FROM expenses
              WHERE user_id = ?), 0) AS totalExpenses,

      IFNULL((SELECT amount
              FROM budget
              WHERE user_id = ?
              ORDER BY id DESC
              LIMIT 1), 0) AS budget;
  `;

  db.query(sql, [userId, userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    const totalExpenses = Number(result[0].totalExpenses);
const budget = Number(result[0].budget);

const remaining = budget - totalExpenses;

const budgetUsed =
  budget > 0
    ? ((totalExpenses / budget) * 100).toFixed(1)
    : 0;

res.json({
  totalExpenses,
  budget,
  remaining,
  budgetUsed
});

  });

});
   

// Reports API
app.get("/reports/:userId", (req, res) => {

  const { userId } = req.params;

  const chartSql = `
    SELECT
      category,
      SUM(amount) AS total
    FROM expenses
    WHERE user_id = ?
    GROUP BY category
    ORDER BY total DESC
  `;

  const summarySql = `
    SELECT
      IFNULL(SUM(amount),0) AS totalSpent,
      COUNT(DISTINCT category) AS categories,
      IFNULL(
        SUM(
          CASE
            WHEN MONTH(expense_date)=MONTH(CURDATE())
            AND YEAR(expense_date)=YEAR(CURDATE())
            THEN amount
            ELSE 0
          END
        ),0
      ) AS thisMonth
    FROM expenses
    WHERE user_id = ?
  `;

  db.query(chartSql, [userId], (err, chartData) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    db.query(summarySql, [userId], (err, summaryData) => {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        chart: chartData,
        summary: summaryData[0]
      });

    });

  });

});
   
// Monthly Report API
app.get("/monthly-report/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT
      MONTHNAME(expense_date) AS month,
      SUM(amount) AS total
    FROM expenses
    WHERE user_id = ?
    GROUP BY MONTH(expense_date), MONTHNAME(expense_date)
    ORDER BY MONTH(expense_date)
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(result);

  });

});
 
// Save Budget API
app.post("/budget", (req, res) => {

  const { user_id, amount, month, year } = req.body;

  const sql = `
    INSERT INTO budget (user_id, amount, month, year)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [user_id, amount, month, year], (err) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json({
      message: "Budget Saved Successfully"
    });

  });

});

app.post("/ai-tips", async (req, res) => {
  try {
    const { summary, categories } = req.body;

    const prompt = `
You are a smart financial advisor for college students.

Here is the user's expense data:

Summary:
${JSON.stringify(summary)}

Category Breakdown:
${JSON.stringify(categories)}

Give exactly 5 short financial tips.

Keep each tip under 20 words.

Use simple English.

Return only the tips.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5
    });

    res.json({
      tips: completion.choices[0].message.content
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Failed to generate AI tips."
    });
  }
});
//temporary chat endpoint for testing
app.post("/chat", async (req, res) => {
  try {

    const { message, userId } = req.body;
    const [expenseResult] = await db.promise().query(
  "SELECT * FROM expenses WHERE user_id = ?",
  [userId]
);

const [dashboardResult] = await db.promise().query(
  "SELECT IFNULL(SUM(amount),0) AS totalExpenses FROM expenses WHERE user_id = ?",
  [userId]
);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
        You are CampusWallet AI, an intelligent financial assistant for college students.

         Always use Indian Rupees (₹), never use $.

      Use the student's actual expense data provided.

       Keep answers short (3–5 lines).

      Never mention JSON, SQL, or database.

       Give practical budgeting advice.

        If asked about expenses, answer using the student's data.
        `
        },
        {
          role: "user",
         content: `
         User Budget Summary:
        ${JSON.stringify(dashboardResult[0])}
        User Expenses:
        ${JSON.stringify(expenseResult)}
        User Question:
        ${message}
        `
       }
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      reply: "Sorry, AI is unavailable."
    });

  }
});

// Profile API
app.get("/profile/:userId", (req, res) => {

  const { userId } = req.params;

  const sql = `
    SELECT
      u.id,
      u.name,
      u.email,
      u.created_at,
      w.available_balance,
      w.savings_balance,
      sg.goal_amount
    FROM users u

    LEFT JOIN wallet w
      ON u.id = w.user_id

    LEFT JOIN savings_goal sg
      ON u.id = sg.user_id

    WHERE u.id = ?
    LIMIT 1
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(result[0]);

  });

});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});