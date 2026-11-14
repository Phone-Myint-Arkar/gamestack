
"use client";

import { useEffect, useState } from "react";
import GameCard from "@/components/GameCard";
import { Input } from "@/components/ui/input";

export default function GameCatalog() {
  const [games, setGames] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/games")
      .then((res) => res.json())
      .then((data) => setGames(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = games.filter((game) =>
    `${game.title} ${game.category || ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <>
      <Input
        className="mb-6 max-w-md"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search board games..."
      />

      {loading ? (
        <p>Loading games...</p>
      ) : filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <p>No games found. Add games through the staff inventory page.</p>
      )}
    </>
  );
}
