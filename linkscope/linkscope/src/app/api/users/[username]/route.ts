import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(req: Request, { params }: { params: { username: string } }) {
  const user = await prisma.user.findUnique({ where: { username: params.username } });
  if (!user) return NextResponse.json({ error: "اليوزر مش موجود" }, { status: 404 });
  return NextResponse.json({ user: { username: user.username, name: user.name, email: user.email } });
}
