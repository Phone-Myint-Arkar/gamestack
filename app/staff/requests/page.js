import { requireUser } from "@/lib/auth";
import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import RequestManager from "@/components/RequestManager";

export default async function StaffRequestsPage() {
  const user = await requireUser();
  if (user.error) redirect("/login");
  if (!["staff", "admin"].includes(user.role)) redirect("/dashboard");
  const [requests] = await pool.execute(
    `SELECT b.*, u.fullname, g.title AS game_title
     FROM borrowings b JOIN users u ON u.id=b.user_id
     JOIN games g ON g.id=b.game_id ORDER BY b.requested_at DESC`
  );
  return <section><h1 className="mb-6 text-4xl font-black">Borrowing requests.</h1><RequestManager initialRequests={requests}/></section>;
}
