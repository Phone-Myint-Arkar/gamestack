
import { pool } from "@/lib/db";
import { getSession } from "@/lib/auth";
import BorrowButton from "@/components/BorrowButton";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function GameDetailPage({ params }) {
  const { id } = await params;

  const [rows] = await pool.execute(
    "SELECT * FROM games WHERE id = ? LIMIT 1",
    [id]
  );

  const game = rows[0];

  if (!game) notFound();

  const user = await getSession();

  return (
    <div className="mx-auto max-w-3xl space-y-5">

      {/* Back Navigation */}
     <Link href="/games">
      <Button variant="neutral" className="mb-4">
        ← Back to games
      </Button>
    </Link>

      {/* Game Details Card */}
      <Card className="overflow-hidden">

        {/* Game Cover */}
        <div className="h-72 w-full overflow-hidden border-b-2 border-border bg-blue-200">
          {game.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={game.image_url}
              alt={game.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-8xl">
              🎲
            </div>
          )}
        </div>

        {/* Game Information */}
        <CardHeader>
          <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {game.category || "Board Game"}
          </p>

          <CardTitle className="text-4xl font-black">
            {game.title}
          </CardTitle>

          <CardDescription className="text-base">
            {game.description || "Ready for your next game night?"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* Game Specifications */}
          <div className="grid grid-cols-3 gap-3 text-center">

            <div className="rounded-base border-2 border-border bg-blue-100 p-4 shadow-shadow">
              <p className="text-2xl font-black">
                {game.min_players ?? "—"}
              </p>
              <p className="text-xs font-bold">Min Players</p>
            </div>

            <div className="rounded-base border-2 border-border bg-yellow-100 p-4 shadow-shadow">
              <p className="text-2xl font-black">
                {game.max_players ?? "—"}
              </p>
              <p className="text-xs font-bold">Max Players</p>
            </div>

            <div className="rounded-base border-2 border-border bg-pink-100 p-4 shadow-shadow">
              <p className="text-2xl font-black">
                {game.play_time ?? "—"}
              </p>
              <p className="text-xs font-bold">Minutes</p>
            </div>

          </div>

          {/* Stock Information */}
          <div className="flex items-center justify-between border-y-2 border-border py-4">
            <span className="font-bold">Available Stock</span>
            <span className="text-xl font-black">
              {game.stock}
            </span>
          </div>

          {/* Borrow Action */}
          {user ? (
            <BorrowButton
              gameId={game.id}
              disabled={game.stock < 1}
            />
          ) : (

              <Link href="/login">
                <Button variant="neutral">
                  Login to Request
                </Button>
              </Link>

          )}

        </CardContent>
      </Card>
    </div>
  );
}
