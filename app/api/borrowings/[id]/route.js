import { pool } from "@/lib/db";
import { requirePermission, requireUser } from "@/lib/auth";

export async function PATCH(request, { params }) {
  const staff = await requirePermission("borrowings:process");
  if (staff.error) return Response.json({ error: staff.error }, { status: staff.status });
  const { id } = await params;
  const { status } = await request.json();
  const allowed = ["approved", "rejected", "borrowed", "returned"];
  if (!allowed.includes(status)) return Response.json({ error: "Invalid status." }, { status: 400 });

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute("SELECT * FROM borrowings WHERE id=? FOR UPDATE", [id]);
    if (!rows.length) {
      await connection.rollback();
      return Response.json({ error: "Request not found." }, { status: 404 });
    }
    const item = rows[0];
    const transitions = {
      pending: ["approved", "rejected"],
      approved: ["borrowed"],
      borrowed: ["returned"],
    };
    if (!transitions[item.status]?.includes(status)) {
      await connection.rollback();
      return Response.json({ error: "This status change is not allowed." }, { status: 409 });
    }
    if (status === "rejected" || status === "returned") {
      await connection.execute("UPDATE games SET stock = stock + ? WHERE id = ?", [item.quantity, item.game_id]);
    }
    await connection.execute(
      "UPDATE borrowings SET status=?, returned_at=IF(?='returned', NOW(), returned_at) WHERE id=?",
      [status, status, id]
    );
    await connection.commit();
    return Response.json({ message: "Status updated", status });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    return Response.json({ error: "Could not update request." }, { status: 500 });
  } finally {
    connection.release();
  }
}

export async function DELETE(request, { params }) {
  const user = await requirePermission("borrowings:cancel_own");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const { id } = await params;
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute("SELECT * FROM borrowings WHERE id=? AND user_id=? FOR UPDATE", [id, user.id]);
    if (!rows.length || rows[0].status !== "pending") {
      await connection.rollback();
      return Response.json({ error: "Only your pending requests can be cancelled." }, { status: 409 });
    }
    await connection.execute("UPDATE games SET stock=stock+? WHERE id=?", [rows[0].quantity, rows[0].game_id]);
    await connection.execute("UPDATE borrowings SET status='cancelled' WHERE id=?", [id]);
    await connection.commit();
    return Response.json({ message: "Request cancelled" });
  } catch (error) {
    await connection.rollback();
    return Response.json({ error: "Could not cancel request." }, { status: 500 });
  } finally {
    connection.release();
  }
}
