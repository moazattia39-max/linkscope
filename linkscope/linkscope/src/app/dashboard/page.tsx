"use client";
import { useEffect, useState } from "react";
export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const [links, setLinks] = useState<any[]>([]);
  const [username, setUsername] = useState("");
  async function load() {
    const res = await fetch(`/api/links`);
    if (res.status === 401) { window.location.href = "/login"; return; }
    const data = await res.json();
    setLinks(data.links || []);
    setUsername(data.username || "");
  }
  useEffect(() => { load(); }, []);
  async function add(e: any) {
    e.preventDefault();
    const res = await fetch("/api/links", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, url }) });
    const data = await res.json();
    setMsg(data.message || data.error);
    if (res.ok) { setTitle(""); setUrl(""); load(); }
  }
  async function del(id: string) {
    await fetch(`/api/links?id=${id}`, { method: "DELETE" });
    load();
  }
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }
  const inputStyle = { padding: 12, borderRadius: 10, border: "1px solid #cbd5e1", color: "#0f172a", background: "white", width: "100%", boxSizing: "border-box" as const };
  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", padding: 20, fontFamily: "sans-serif", color: "white" }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <h1 style={{ textAlign: "center" }}>لوحة التحكم 🎛️</h1>
        <p style={{ textAlign: "center", opacity: 0.7 }}>اهلا @{username}</p>
        <div style={{ background: "white", color: "#0f172a", padding: 20, borderRadius: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="اسم اللينك - مثال: انستجرام" style={inputStyle} />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="اللينك - مثال: https://instagram.com/moaaz" style={inputStyle} />
          <button onClick={add} style={{ padding: 12, borderRadius: 10, background: "#7c3aed", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }}>اضافة لينك</button>
          {msg && <p style={{ textAlign: "center", fontWeight: 600 }}>{msg}</p>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
          {links.map((l: any) => (
            <div key={l.id} style={{ background: "white", color: "#0f172a", padding: 14, borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><b>{l.title}</b><div style={{ fontSize: 12, color: "#64748b" }}>{l.url}</div></div>
              <button onClick={() => del(l.id)} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>مسح</button>
            </div>
          ))}
        </div>
        <a href={`/${username}`} style={{ display: "block", textAlign: "center", marginTop: 20, color: "#a78bfa" }}>شوف بروفايلي ↗️</a>
        <button onClick={logout} style={{ display: "block", width: "100%", marginTop: 12, padding: 10, borderRadius: 10, background: "#ef4444", color: "white", border: "none", cursor: "pointer" }}>خروج</button>
      </div>
    </div>
  );
}
