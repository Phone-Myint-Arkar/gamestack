import { requireUser } from "@/lib/auth";
import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import UserManager from "@/components/UserManager";

export default async function AdminUsersPage() {
  const user = await requireUser();
  if (user.error) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  const [users] = await pool.execute("SELECT id, fullname, email, role, created_at FROM users ORDER BY created_at DESC");
  return <section><h1 className="mb-6 text-4xl font-black">Manage members.</h1><UserManager initialUsers={users}/></section>;
}
