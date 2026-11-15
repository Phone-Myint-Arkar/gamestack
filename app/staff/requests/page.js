
import { requireUser } from "@/lib/auth";
import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import RequestManager from "@/components/RequestManager";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function StaffRequestsPage() {
  const user = await requireUser();

  if (user.error) redirect("/login");
  if (!["staff", "admin"].includes(user.role)) redirect("/dashboard");

  const [requests] = await pool.execute(
    `SELECT b.*, u.fullname, g.title AS game_title
     FROM borrowings b
     JOIN users u ON u.id = b.user_id
     JOIN games g ON g.id = b.game_id
     ORDER BY b.requested_at DESC`
  );

  return (
    <section className="space-y-8">

      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-black uppercase tracking-widest text-muted-foreground">
          Staff Management
        </p>

        <h1 className="text-4xl font-black tracking-tight">
          Borrowing Requests.
        </h1>

        <p className="mt-2 text-muted-foreground">
          Review and manage board game borrowing requests.
        </p>
      </div>

      {/* Request Manager */}
      <Card className="border-2 border-black bg-[#FFF0BD] p-2 shadow-[5px_5px_0px_0px_#000]">

        <CardContent className="p-2">
          <RequestManager initialRequests={requests} />
        </CardContent>  
      </Card>

    </section>
  );
}
