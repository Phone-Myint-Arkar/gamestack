import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET(request, { params }) {
  const { id } = await params;
  const [rows] = await pool.execute("SELECT * FROM games WHERE id = ? LIMIT 1", [id]);
  if (!rows.length) return Response.json({ error: "Game not found" }, { status: 404 });
  return Response.json(rows[0]);
}

export async function PATCH(request, { params }) {
  const user = await requirePermission("games:update");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const { id } = await params;
  const { title, description, category, stock } = await request.json();
  await pool.execute(
    "UPDATE games SET title = COALESCE(?, title), description = COALESCE(?, description), category = COALESCE(?, category), stock = COALESCE(?, stock) WHERE id = ?",
    [title ?? null, description ?? null, category ?? null, stock === undefined ? null : Number(stock), id]
  );
  const [rows] = await pool.execute("SELECT * FROM games WHERE id = ?", [id]);
  if (!rows.length) return Response.json({ error: "Game not found" }, { status: 404 });
  return Response.json(rows[0]);
}
