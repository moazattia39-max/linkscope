import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, username, password, name } = await req.json();
    if (!email || !username || !password) {
      return NextResponse.json({ error: "كل الحقول مطلوبة" }, { status: 400 });
    }
    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      return NextResponse.json({ error: "الايميل او اليوزر موجود بالفعل" }, { status: 400 });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, username, password: hashed, name: name || username },
    });
    return NextResponse.json(
      { message: "تم انشاء الحساب", user: { id: user.id, email: user.email, username: user.username } },
      { status: 201 }
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "حصل خطأ في السيرفر" }, { status: 500 });
  }
}