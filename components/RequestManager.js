"use client";

import { useState } from "react";

export default function RequestManager({ initialRequests }) {
  const [items, setItems] = useState(initialRequests);
  const [message, setMessage] = useState("");

  async function updateStatus(id, status) {
    const res = await fetch(`/api/borrowings/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) return setMessage(data.error || "Update failed");
    setItems(items.map(item => item.id === id ? { ...item, status } : item));
    setMessage("Request updated.");
  }

  return <div className="grid gap-4">
    {message && <p className="font-bold">{message}</p>}
    {items.map(item => <article key={item.id} className="nb-card flex flex-wrap items-center justify-between gap-4 p-4">
      <div><h2 className="text-lg font-black">{item.game_title}</h2><p className="text-sm">{item.fullname} · Qty {item.quantity}</p><p className="text-xs font-bold uppercase">{item.status}</p></div>
      {item.status === "pending" && <div className="flex gap-2"><button className="nb-button" onClick={() => updateStatus(item.id, "approved")}>Approve</button><button className="nb-button bg-[#ffaaa5]" onClick={() => updateStatus(item.id, "rejected")}>Reject</button></div>}
      {item.status === "approved" && <button className="nb-button" onClick={() => updateStatus(item.id, "borrowed")}>Mark borrowed</button>}
      {item.status === "borrowed" && <button className="nb-button" onClick={() => updateStatus(item.id, "returned")}>Mark returned</button>}
    </article>)}
    {!items.length && <p>No borrowing requests yet.</p>}
  </div>;
}
