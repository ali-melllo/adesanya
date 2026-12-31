import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const eq = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
function sign(v: string) {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be 32+ characters");
  return createHmac("sha256", s).update(v).digest("hex");
}
export function hashPassword(p: string, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(p, salt, 64).toString("hex")}`;
}
export const checkPassword = (p: string, stored: string) => eq(hashPassword(p, stored.split(":")[0]), stored);

export async function startSession(userId: string) {
  const v = `${userId}.${Date.now() + 7 * 864e5}`;
  (await cookies()).set("session", `${v}.${sign(v)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 7 * 86400 });
}
export async function getUserId() {
  const [id, exp, mac] = (await cookies()).get("session")?.value.split(".") ?? [];
  return id && exp && mac && eq(mac, sign(`${id}.${exp}`)) && Number(exp) > Date.now() ? id : null;
}
