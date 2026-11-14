import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET() {
  const user = await requirePermission("borrowings:read_own");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const [rows] = await pool.execute(
    "SELECT b.*, g.title AS game_title FROM borrowings b JOIN games g ON g.id=b.game_id WHERE b.user_id=? ORDER BY b.requested_at DESC",
    [user.id]
  );
  return Response.json(rows);
}

export async function POST(request) {
  const user = await requirePermission("borrowings:create");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const { game_id, quantity = 1 } = await request.json();
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 1) return Response.json({ error: "Invalid quantity." }, { status: 400 });

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [games] = await connection.execute("SELECT id, stock FROM games WHERE id=? FOR UPDATE", [game_id]);
    if (!games.length || games[0].stock < qty) {
      await connection.rollback();
      return Response.json({ error: "Not enough stock is available." }, { status: 409 });
    }
    // Reserve available stock when a request is created; rejection/cancellation restores it.
    await connection.execute("UPDATE games SET stock = stock - ? WHERE id = ?", [qty, game_id]);
    const [result] = await connection.execute(
      "INSERT INTO borrowings (user_id, game_id, quantity, status) VALUES (?, ?, ?, 'pending')",
      [user.id, game_id, qty]
    );
    await connection.commit();
    return Response.json({ id: result.insertId, user_id: user.id, game_id, quantity: qty, status: "pending" }, { status: 201 });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    return Response.json({ error: "Could not create borrowing request." }, { status: 500 });
  } finally {
    connection.release();
  }
}
