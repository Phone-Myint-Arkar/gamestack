import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET(request, { params }) {
  const { id } = await params;
  const [rows] = await pool.execute(
    "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games WHERE id = ? LIMIT 1",
    [id]
  );
  if (!rows.length) return Response.json({ error: "Game not found" }, { status: 404 });
  return Response.json(rows[0]);
}

export async function PATCH(request, { params }) {
  const user = await requirePermission("games:update");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const { id } = await params;
  const { title, description, stock } = await request.json();
  await pool.execute(
    "UPDATE games SET title = COALESCE(?, title), description = COALESCE(?, description), stock = COALESCE(?, stock) WHERE id = ?",
    [title ?? null, description ?? null, stock === undefined ? null : Number(stock), id]
  );
  const [rows] = await pool.execute(
    "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games WHERE id = ?",
    [id]
  );
  if (!rows.length) return Response.json({ error: "Game not found" }, { status: 404 });
  return Response.json(rows[0]);
}

export async function DELETE(request, { params }) {
  const user = await requirePermission("games:delete");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });

  const { id } = await params;
  try {
    const [result] = await pool.execute("DELETE FROM games WHERE id = ?", [id]);
    if (!result.affectedRows) {
      return Response.json({ error: "Game not found." }, { status: 404 });
    }
    return Response.json({ success: true });
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return Response.json(
        { error: "This game cannot be deleted because it has borrowing history." },
        { status: 409 }
      );
    }
    console.error(error);
    return Response.json({ error: "Could not delete game." }, { status: 500 });
  }
}
