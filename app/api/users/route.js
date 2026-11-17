
import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET() {
  const admin = await requirePermission("users:manage");

  if (admin.error) {
    return Response.json(
      { error: admin.error },
      { status: admin.status }
    );
  }

  const [rows] = await pool.execute(
    "SELECT id, fullname, email, role, created_at FROM users ORDER BY created_at DESC"
  );

  return Response.json(rows);
}

export async function PATCH(request) {
  const admin = await requirePermission("users:manage");

  if (admin.error) {
    return Response.json(
      { error: admin.error },
      { status: admin.status }
    );
  }

  const { id, role } = await request.json();
  const userId = Number(id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return Response.json({ error: "Invalid user ID." }, { status: 400 });
  }

  if (!["member", "staff", "admin"].includes(role)) {
    return Response.json({ error: "Invalid role." }, { status: 400 });
  }

  if (userId === Number(admin.id) && role !== "admin") {
    return Response.json(
      { error: "You cannot remove your own admin role." },
      { status: 400 }
    );
  }

  const [result] = await pool.execute(
    "UPDATE users SET role=? WHERE id=?",
    [role, userId]
  );

  if (result.affectedRows === 0) {
    return Response.json({ error: "User not found." }, { status: 404 });
  }

  return Response.json({ message: "Role updated." });
}

// DELETE USER
export async function DELETE(request) {
  const admin = await requirePermission("users:manage");

  if (admin.error) {
    return Response.json(
      { error: admin.error },
      { status: admin.status }
    );
  }

  const { id } = await request.json();
  const userId = Number(id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return Response.json(
      { error: "Invalid user ID." },
      { status: 400 }
    );
  }

  // Prevent deleting yourself
  if (userId === Number(admin.id)) {
    return Response.json(
      { error: "You cannot delete your own account." },
      { status: 400 }
    );
  }

  // Check user exists
  const [users] = await pool.execute(
    "SELECT id FROM users WHERE id=?",
    [userId]
  );

  if (users.length === 0) {
    return Response.json(
      { error: "User not found." },
      { status: 404 }
    );
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Delete user's borrowing history first
    await connection.execute(
      "DELETE FROM borrowings WHERE user_id=?",
      [userId]
    );

    // Delete user account
    await connection.execute(
      "DELETE FROM users WHERE id=?",
      [userId]
    );

    await connection.commit();

    return Response.json({
      message: "User and borrowing history deleted successfully."
    });

  } catch (error) {
    await connection.rollback();

    console.error("Delete user error:", error);

    return Response.json(
      { error: "Could not delete user." },
      { status: 500 }
    );

  } finally {
    connection.release();
  }
}