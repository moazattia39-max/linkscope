"use client";
import { useState } from "react";
export default function SignupPage() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function handleSubmit(e: any) {
    e.preventDefault();
    setMsg("جارى انشاء الحساب...");
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, username, email, password }),
    });
    const data = await res.json();
    if (res.ok) setMsg("تم انشاء الحساب يا " + data.user.username + " 🎉 روح سجل دخول");
    else setMsg(data.error || "حصل خطأ");
  }
  const inputStyle = { padding: 12, borderRadius: 10, border: "1px solid #cbd5e1", color: "#0f172a", background: "white", outline: "none", width: "100%", boxSizing: "border-box" as const };
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f172a", fontFamily: "sans-serif" }}>
      <form onSubmit={handleSubmit} style={{ background: "white", padding: 32, borderRadius: 16, width: 380, display: "flex", flexDirection: "column", gap: 12 }}>
        <h1 style={{ textAlign: "center", fontSize: 26, fontWeight: 800, color: "#0f172a", margin: 0 }}>LinkScope 🔗</h1>
        <p style={{ textAlign: "center", color: "#64748b", margin: 0 }}>اعمل حساب جديد</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم" style={inputStyle} />
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="اليوزر - مثال: ahmed123" style={inputStyle} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="الايميل" style={inputStyle} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="الباسورد" style={inputStyle} />
        <button style={{ padding: 12, borderRadius: 10, background: "#7c3aed", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }}>انشاء حساب</button>
        {msg && <p style={{ textAlign: "center", fontSize: 14, color: "#0f172a", fontWeight: 600 }}>{msg}</p>}
        <a href="/login" style={{ textAlign: "center", fontSize: 13, color: "#7c3aed" }}>عندك حساب؟ سجل دخول</a>
      </form>
    </div>
  );
}
