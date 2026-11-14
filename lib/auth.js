import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { pool } from "@/lib/db";
import { can } from "@/lib/rbac";

const COOKIE_NAME = "boardhub_token";
const secret = new TextEncoder().encode(process.env.JWT_SECRET || "development-secret-change-this-value");

export async function createToken(user) {
  return new SignJWT({
    id: user.id,
    fullname: user.fullname,
    email: user.email,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    return {
      id: Number(payload.id),
      fullname: payload.fullname,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export async function setSession(token) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function requireUser() {
  const user = await getSession();
  if (!user) return { error: "Unauthorized", status: 401 };
  // Read the current role from MySQL so role changes take effect immediately.
  const [rows] = await pool.execute(
    "SELECT id, fullname, email, role FROM users WHERE id = ? LIMIT 1",
    [user.id]
  );
  if (!rows.length) return { error: "Unauthorized", status: 401 };
  return rows[0];
}

export async function requirePermission(permission) {
  const user = await requireUser();
  if (user.error) return user;
  if (!can(user.role, permission)) return { error: "Forbidden", status: 403 };
  return user;
}
