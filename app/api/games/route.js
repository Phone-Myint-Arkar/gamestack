import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET() {
  const [rows] = await pool.execute("SELECT * FROM games ORDER BY title");
  return Response.json(rows);
}

export async function POST(request) {
  const user = await requirePermission("games:create");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const { title, description = "", category = "", stock = 0 } = await request.json();
  if (!title?.trim() || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return Response.json({ error: "A title and valid stock amount are required." }, { status: 400 });
  }
  const [result] = await pool.execute(
    "INSERT INTO games (title, description, category, stock) VALUES (?, ?, ?, ?)",
    [title.trim(), description, category, Number(stock)]
  );
  const [rows] = await pool.execute("SELECT * FROM games WHERE id = ?", [result.insertId]);
  return Response.json(rows[0], { status: 201 });
}
