import { requireUser } from "@/lib/auth";
import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import StaffGameManager from "@/components/StaffGameManager";

export default async function StaffGamesPage() {
  const user = await requireUser();
  if (user.error) redirect("/login");
  if (!["staff", "admin"].includes(user.role)) redirect("/dashboard");
  const [games] = await pool.execute(
    "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games ORDER BY title"
  );
  return <section><h1 className="mb-6 text-4xl font-black">Game inventory.</h1><StaffGameManager initialGames={games}/></section>;
}
