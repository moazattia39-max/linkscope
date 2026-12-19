import { cookies } from "next/headers";
import { jwtVerify } from "jose";
const secret = new TextEncoder().encode(process.env.JWT_SECRET || "linkscope-super-secret-12345-change-this");
export async function getSessionUser() {
  try {
    const token = (await cookies()).get("session")?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, secret);
    return payload as { id: string; username: string; email: string };
  } catch { return null; }
}
