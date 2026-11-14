import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { createToken, setSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const { fullname, email, password } = await request.json();
    if (!fullname?.trim() || !email?.trim() || !password || password.length < 8) {
      return Response.json({ error: "Enter your name, a valid email, and a password of at least 8 characters." }, { status: 400 });
    }
    const [existing] = await pool.execute("SELECT id FROM users WHERE email = ? LIMIT 1", [email.trim().toLowerCase()]);
    if (existing.length) return Response.json({ error: "Email is already registered." }, { status: 409 });
    const hash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute(
      "INSERT INTO users (fullname, email, password, role) VALUES (?, ?, ?, 'member')",
      [fullname.trim(), email.trim().toLowerCase(), hash]
    );
    const user = { id: result.insertId, fullname: fullname.trim(), email: email.trim().toLowerCase(), role: "member" };
    await setSession(await createToken(user));
    return Response.json({ user }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Registration failed. Check the database connection." }, { status: 500 });
  }
}
