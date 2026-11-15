import { requireUser } from "@/lib/auth";
import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

export default async function MyBorrowingsPage() {
  const user = await requireUser();
  if (user.error) redirect("/login");
  const [rows] = await pool.execute(
    `SELECT b.*, g.title AS game_title
     FROM borrowings b JOIN games g ON g.id = b.game_id
     WHERE b.user_id = ? ORDER BY b.requested_at DESC`,
    [user.id]
  );
  return <section>
    <Card>
      <CardHeader>
        <CardTitle>My Borrowings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="nb-card overflow-hidden">
          {rows.length ? rows.map(item => (
            <div key={item.id} className="flex flex-wrap justify-between gap-3 border-b-2 border-black p-4 last:border-0">
              <div>
                <b>{item.game_title}</b>
                <p className="text-sm">Quantity: {item.quantity}</p>
              </div>
              <span className="h-fit border-2 border-black bg-[#ffdc58] px-3 py-1 text-sm font-bold uppercase">{item.status}</span>
            </div>
          )) : (
            <p className="p-6">You have no borrowing requests yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  </section>;
}
