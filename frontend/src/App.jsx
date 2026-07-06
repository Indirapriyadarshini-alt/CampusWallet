import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Budget from "./pages/Budget";
import Reports from "./pages/Reports";
import AIInsights from "./pages/AIInsights";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AIChat from "./components/AIChat";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/expenses" element={<Expenses />} />

        <Route path="/budget" element={<Budget />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/ai-insights" element={<AIInsights />} />

        <Route path="/settings" element={<Settings />} />

      </Routes>

      <AIChat />

    </BrowserRouter>
  );
}

export default App;