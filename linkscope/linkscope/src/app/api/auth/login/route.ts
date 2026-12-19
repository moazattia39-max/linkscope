import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { SignJWT } from "jose";
const secret = new TextEncoder().encode(process.env.JWT_SECRET || "linkscope-super-secret-12345-change-this");
export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "اكتب الايميل والباسورد" }, { status: 400 });
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: "المستخدم مش موجود" }, { status: 404 });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return NextResponse.json({ error: "الباسورد غلط" }, { status: 401 });
    const token = await new SignJWT({ id: user.id, username: user.username, email: user.email }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(secret);
    const res = NextResponse.json({ message: "تم الدخول بنجاح", user: { id: user.id, email: user.email, username: user.username, name: user.name } });
    res.cookies.set("session", token, { httpOnly: true, secure: false, sameSite: "lax", path: "/", maxAge: 60*60*24*7 });
    return res;
  } catch (e) { console.error(e); return NextResponse.json({ error: "حصل خطأ في السيرفر" }, { status: 500 }); }
}
