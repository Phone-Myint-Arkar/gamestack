
import Link from "next/link";
import { pool } from "@/lib/db";
import GameCard from "@/components/GameCard";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";

export default async function HomePage() {
  let games = [];

  try {
    const [rows] = await pool.execute(
      "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games ORDER BY created_at DESC LIMIT 3"
    );
    games = rows;
  } catch {}

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <ScrollReveal>
        <section className="nb-card grid gap-8 p-8 md:grid-cols-[1.3fr_.7fr] md:p-12">
          <div>
            <p className="font-bold uppercase tracking-[.2em]">
              Your next game night starts here
            </p>

            <h1 className="mt-4 max-w-2xl text-5xl font-black leading-[1.05] md:text-7xl">
              PLAY MORE.<br />BORROW EASY.
            </h1>

            <p className="mt-5 max-w-xl text-lg">
              Discover the club collection, request your favourite board
              games, and keep your game nights rolling.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/games">
                <Button>Explore games</Button>
              </Link>

              <Link href="/register">
                <Button variant="neutral">Join GameStack</Button>
              </Link>
            </div>
          </div>

          <div className="flex min-h-52 items-center justify-center text-8xl">
            <img
              src="/images/boardgame_hero.png"
              alt="Board games Hero"
              className="h-full w-full object-cover"
            />
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Games Section */}
      <ScrollReveal delay={0.15}>
        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest">
                The collection
              </p>
              <h2 className="text-3xl font-black">
                Featured games
              </h2>
            </div>

            <Link href="/games" className="font-bold underline">
              View all →
            </Link>
          </div>

          {games.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
            </div>
          ) : (
            <div className="nb-card p-8">
              <p className="font-bold">Your game shelf is waiting.</p>
              <p className="mt-1 text-sm">
                Add a few sample games in phpMyAdmin to populate this section.
              </p>
            </div>
          )}
        </section>
      </ScrollReveal>

    </div>
  );
}
