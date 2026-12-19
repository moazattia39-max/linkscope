import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
function getIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("واتس") || t.includes("whats")) return "💬";
  if (t.includes("انست") || t.includes("insta")) return "📸";
  if (t.includes("تيك") || t.includes("tiktok")) return "🎵";
  if (t.includes("يوتيوب") || t.includes("youtube")) return "▶️";
  if (t.includes("فيس") || t.includes("face")) return "👍";
  if (t.includes("تلجرام") || t.includes("telegram")) return "✈️";
  if (t.includes("تويتر") || t.includes("x")) return "🐦";
  return "🔗";
}
export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await prisma.user.findUnique({ where: { username }, include: { links: true } });
  if (!user) return notFound();
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg,#0f172a 0%,#1e1b4b 40%,#7c3aed 100%)", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px", fontFamily: "sans-serif", color: "white" }}>
      <div style={{ width: 110, height: 110, borderRadius: "50%", background: "linear-gradient(135deg,#f472b6,#a78bfa)", border: "4px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, fontWeight: 800, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>{user.name?.[0] || "M"}</div>
      <h1 style={{ margin: "16px 0 4px", fontSize: 30, fontWeight: 800 }}>{user.name}</h1>
      <p style={{ opacity: 0.8, margin: 0, fontSize: 16 }}>@{user.username}</p>
      <p style={{ opacity: 0.7, margin: "10px 0 0", fontSize: 14, textAlign: "center", maxWidth: 320 }}>اهلا بيك في صفحتي ✨ كل لينكاتي في مكان واحد</p>
      <div style={{ marginTop: 28, width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", gap: 12 }}>
        {user.links.length === 0 && <p style={{ textAlign: "center", opacity: 0.8 }}>لسه مفيش لينكات، ضيف من لوحة التحكم</p>}
        {user.links.map((l: any) => (
          <a key={l.id} href={l.url} target="_blank" style={{ background: "rgba(255,255,255,0.95)", color: "#0f172a", padding: 16, borderRadius: 16, textAlign: "center", fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}><span style={{ fontSize: 20 }}>{getIcon(l.title)}</span> {l.title}</a>
        ))}
        <a href="https://wa.me/201000000000" target="_blank" style={{ background: "#25D366", color: "white", padding: 16, borderRadius: 16, textAlign: "center", fontWeight: 800, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>💬 كلمني واتساب</a>
      </div>
      <p style={{ marginTop: 28, fontSize: 12, opacity: 0.6 }}>Made with ❤️ LinkScope</p>
    </div>
  );
}
