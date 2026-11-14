import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET() {
  const admin = await requirePermission("users:manage");
  if (admin.error) return Response.json({ error: admin.error }, { status: admin.status });
  const [rows] = await pool.execute("SELECT id, fullname, email, role, created_at FROM users ORDER BY created_at DESC");
  return Response.json(rows);
}

export async function PATCH(request) {
  const admin = await requirePermission("users:manage");
  if (admin.error) return Response.json({ error: admin.error }, { status: admin.status });
  const { id, role } = await request.json();
  if (!["member", "staff", "admin"].includes(role)) return Response.json({ error: "Invalid role." }, { status: 400 });
  if (Number(id) === Number(admin.id) && role !== "admin") return Response.json({ error: "You cannot remove your own admin role." }, { status: 400 });
  await pool.execute("UPDATE users SET role=? WHERE id=?", [role, id]);
  return Response.json({ message: "Role updated" });
}
