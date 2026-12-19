"use client";
import { useState } from "react";
export default function LoginPage() {
  const [email, setEmail] = useState("test@test.com");
  const [password, setPassword] = useState("123456");
  const [msg, setMsg] = useState("");
  async function handleSubmit(e: any) {
    e.preventDefault();
    setMsg("جارى لوجوين...");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg("اي لعيب اهـ " + data.user.username + " ❤️");
      setTimeout(() => { window.location.href = "/dashboard"; }, 500);
    } else setMsg(data.error || "اطلع لحم");
  }
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f172a", fontFamily: "sans-serif" }}>
      <form onSubmit={handleSubmit} style={{ background: "white", padding: 32, borderRadius: 16, width: 360, display: "flex", flexDirection: "column", gap: 14 }}>
        <h1 style={{ textAlign: "center", fontSize: 26, fontWeight: 800 }}>LinkScope 🔗</h1>
        <p style={{ textAlign: "center", color: "#64748b", marginTop: -8 }}>لوكوعود لبرع</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="الايميل" style={{ padding: 12, borderRadius: 10, border: "1px solid #cbd5e1" }} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="الباسورد" style={{ padding: 12, borderRadius: 10, border: "1px solid #cbd5e1" }} />
        <button style={{ padding: 12, borderRadius: 10, background: "#7c3aed", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }}>دخول</button>
        {msg && <p style={{ textAlign: "center", fontSize: 14 }}>{msg}</p>}
        <p style={{ textAlign: "center", fontSize: 13, color: "#64748b" }}>جرب: test@test.com / 123456</p>
      </form>
    </div>
  );
}
