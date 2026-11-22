import { pool } from "@/lib/db";
import { requirePermission } from "@/lib/auth";

export async function GET() {
  const [rows] = await pool.execute(
    "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games ORDER BY title"
  );
  return Response.json(rows);
}

export async function POST(request) {
  const user = await requirePermission("games:create");
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  const {
    title,
    description = "",
    stock = 0,
    image_url = "",
    min_players = null,
    max_players = null,
    play_time = null,
  } = await request.json();
  if (!title?.trim() || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return Response.json({ error: "A title and valid stock amount are required." }, { status: 400 });
  }
  const optionalCounts = { min_players, max_players, play_time };
  for (const [field, value] of Object.entries(optionalCounts)) {
    if (value !== null && value !== "" && (!Number.isInteger(Number(value)) || Number(value) < 0)) {
      return Response.json({ error: `${field} must be a non-negative whole number.` }, { status: 400 });
    }
  }
  const minPlayers = min_players === null || min_players === "" ? null : Number(min_players);
  const maxPlayers = max_players === null || max_players === "" ? null : Number(max_players);
  if (minPlayers !== null && maxPlayers !== null && minPlayers > maxPlayers) {
    return Response.json({ error: "Minimum players cannot exceed maximum players." }, { status: 400 });
  }
  const [result] = await pool.execute(
    "INSERT INTO games (title, description, stock, image_url, min_players, max_players, play_time) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title.trim(), description, Number(stock), image_url.trim() || null, minPlayers, maxPlayers, play_time === null || play_time === "" ? null : Number(play_time)]
  );
  const [rows] = await pool.execute(
    "SELECT id, title, description, stock, image_url, min_players, max_players, play_time FROM games WHERE id = ?",
    [result.insertId]
  );
  return Response.json(rows[0], { status: 201 });
}
