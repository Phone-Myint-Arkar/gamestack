"use client";

import { useState } from "react";

export default function StaffGameManager({ initialGames }) {
  const [games, setGames] = useState(initialGames);
  const [form, setForm] = useState({ title: "", description: "", category: "", stock: 1 });
  const [message, setMessage] = useState("");

  async function addGame(e) {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/games", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, stock: Number(form.stock) }),
    });
    const data = await res.json();
    if (!res.ok) return setMessage(data.error || "Could not add game");
    setGames([data, ...games]);
    setForm({ title: "", description: "", category: "", stock: 1 });
    setMessage("Game added.");
  }

  return <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
    <form onSubmit={addGame} className="nb-card grid h-fit gap-3 p-5">
      <h2 className="text-2xl font-black">Add a game</h2>
      {["title", "category", "description", "stock"].map(field => <label key={field} className="grid gap-1 text-sm font-bold capitalize">{field}
        {field === "description" ? <textarea className="nb-input" rows="3" value={form[field]} onChange={e => setForm({...form,[field]:e.target.value})}/> :
          <input className="nb-input" type={field === "stock" ? "number" : "text"} min={field === "stock" ? "0" : undefined} required={field === "title"} value={form[field]} onChange={e => setForm({...form,[field]:e.target.value})}/>}
      </label>)}
      <button className="nb-button">Add to inventory</button>
      {message && <p className="text-sm font-bold">{message}</p>}
    </form>
    <div className="nb-card divide-y-2 divide-black">
      {games.map(game => <div key={game.id} className="flex justify-between gap-3 p-4"><b>{game.title}</b><span className="text-sm">Stock: {game.stock}</span></div>)}
    </div>
  </div>;
}
