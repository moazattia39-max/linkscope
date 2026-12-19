import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
export async function POST(req: Request) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "لازم تسجل دخول الاول" }, { status: 401 });
  const { title, url } = await req.json();
  if (!title || !url) return NextResponse.json({ error: "اكتب كل البيانات" }, { status: 400 });
  const link = await prisma.link.create({ data: { title, url, userId: session.id } });
  return NextResponse.json({ message: "تم اضافة اللينك", link });
}
export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "لازم تسجل دخول الاول" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { id: session.id }, include: { links: { orderBy: { createdAt: "desc" } } } });
  return NextResponse.json({ links: user?.links || [], username: user?.username });
}
export async function DELETE(req: Request) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "لازم تسجل دخول الاول" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (id) {
    const link = await prisma.link.findUnique({ where: { id } });
    if (!link || link.userId !== session.id) return NextResponse.json({ error: "مش بتاعك" }, { status: 403 });
    await prisma.link.delete({ where: { id } });
  }
  return NextResponse.json({ message: "تم المسح" });
}
