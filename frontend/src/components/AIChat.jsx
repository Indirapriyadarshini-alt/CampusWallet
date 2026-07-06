import { useState, useEffect, useRef } from "react";
function AIChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
const [messages, setMessages] = useState([]);
const [loading, setLoading] = useState(false);
const [typing, setTyping] = useState(false);
const chatEndRef = useRef(null);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);

const sendMessage = async (customMessage) => {

  const userMessage = customMessage || message;

  if (!userMessage.trim()) return;
  if (!customMessage) {
  setMessage("");
  }
  setTyping(true);


  // Show user message immediately
setMessages(prev => [
  ...prev,
  { sender: "You", text: userMessage }
]);
  setLoading(true);

  const response = await fetch("http://localhost:5000/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    message: userMessage,
    userId: localStorage.getItem("userId")
  })
});

  const data = await response.json();

  // Small delay so Typing... is visible
  await new Promise(resolve => setTimeout(resolve, 1000));
  setTyping(false);
  setMessages(prev => [
  ...prev,
  {
    sender: "AI",
    text: data.reply
  }
]);

  setLoading(false);
};
  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "none",
          background: "#2196F3",
          color: "#fff",
          fontSize: "28px",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0,0,0,.3)",
          zIndex: 9999
        }}
      >
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "95px",
            right: "25px",
            width: "400px",
            height: "600px",
            background: "#fff",
            borderRadius: "15px",
            boxShadow: "0 10px 30px rgba(0,0,0,.2)",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column"
          }}
        >
<div
  style={{
    background: "#2196F3",
    color: "#fff",
    padding: "15px",
    borderTopLeftRadius: "15px",
    borderTopRightRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  }}
>
  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <div
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "#fff",
        color: "#2196F3",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "22px"
      }}
    >
      🤖
    </div>

    <div>
      <div style={{ fontWeight: "bold" }}>
        CampusWallet AI
      </div>

      <div
        style={{
          fontSize: "12px",
          opacity: 0.8
        }}
      >
        Online
      </div>
    </div>
  </div>

  <button
    onClick={() => setOpen(false)}
    style={{
      background: "transparent",
      border: "none",
      color: "#fff",
      fontSize: "20px",
      cursor: "pointer"
    }}
  >
    ✕
  </button>
</div>

          <div
            style={{
              flex: 1,
              padding: "15px",
              overflowY: "auto"
            }}
          >
            {messages.length === 0 ? (
            <div>
  <p style={{ marginBottom: "15px" }}>
    👋 Hello! I'm your AI Financial Assistant.
  </p>

  <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
    Try asking me:
  </p>

  {[
    "How much did I spend?",
    "Which category has the highest expense?",
    "Give me budgeting tips.",
    "Am I within my budget?"
  ].map((question, index) => (
    <button
      key={index}
      onClick={() => {
  setMessage(question);

  setTimeout(() => {
    document
      .querySelector('input[placeholder="Ask me anything..."]')
      ?.focus();

    sendMessage(question);
  }, 50);
}}
      style={{
        display: "block",
        width: "100%",
        textAlign: "left",
        padding: "10px",
        marginBottom: "10px",
        border: "none",
        borderRadius: "10px",
        background: "#f5f5f5",
        cursor: "pointer"
      }}
    >
      💬 {question}
    </button>
  ))}
</div>
            ) : (
             messages.map((msg, index) => (
              <div
              key={index}
               style={{
               display: "flex",
               justifyContent:
                msg.sender === "You" ? "flex-end" : "flex-start",
               marginBottom: "10px"
                 }}
                >
                 <div
                 style={{
                 maxWidth: "80%",
                 padding: "10px 14px",
                  borderRadius: "15px",
                 background:
                 msg.sender === "You" ? "#2196F3" : "#f1f1f1",
                 color:
                 msg.sender === "You" ? "#fff" : "#000"
               }}
                  >
                  <>
                <div
                  style={{
                   fontSize: "11px",
                   fontWeight: "bold",
                  marginBottom: "4px",
                     opacity: 0.7
                         }}
                    >
                     {msg.sender === "You" ? "👤 You" : "🤖 CampusWallet AI"}
                       </div>
               <div>{msg.text}</div>
                </>
                 </div>
                </div>
              ))
          )}
          {typing && (
  <div
    style={{
      display: "flex",
      justifyContent: "flex-start",
      marginBottom: "10px"
    }}
  >
    <div
      style={{
        background: "#f1f1f1",
        padding: "10px 14px",
        borderRadius: "15px",
        color: "#666",
        fontStyle: "italic"
      }}
    >
      🤖 CampusWallet AI is typing...
    </div>
  </div>
)}
          <div ref={chatEndRef}></div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px",
              borderTop: "1px solid #ddd"
            }}
          >
            <input
             type="text"
             placeholder="Ask me anything..."
             value={message}
             onChange={(e) => setMessage(e.target.value)}
             onKeyDown={(e) => {
            if (e.key === "Enter") {
             sendMessage();
            }
            }}
             style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc"
              }}
            />

            <button
            onClick={sendMessage}
              style={{
                marginLeft: "10px",
                background: "#2196F3",
                color: "#fff",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              {loading ? "..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIChat;