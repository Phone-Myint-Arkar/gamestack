import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { createToken, setSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const [rows] = await pool.execute(
      "SELECT id, fullname, email, password, role FROM users WHERE email = ? LIMIT 1",
      [email?.trim().toLowerCase()]
    );
    if (!rows.length || !(await bcrypt.compare(password || "", rows[0].password))) {
      return Response.json({ error: "Incorrect email or password." }, { status: 401 });
    }
    const user = rows[0];
    await setSession(await createToken(user));
    return Response.json({ user: { id: user.id, fullname: user.fullname, email: user.email, role: user.role } });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Login failed. Check the database connection." }, { status: 500 });
  }
}
