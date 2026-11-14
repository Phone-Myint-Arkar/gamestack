"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BorrowButton({ gameId, disabled }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function requestBorrow() {
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/borrowings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ game_id: gameId, quantity: 1 }),
    });
    const data = await response.json();
    setMessage(response.ok ? "Request submitted!" : data.error || "Could not submit request");
    setBusy(false);
    if (response.ok) router.refresh();
  }

  return (
    <div className="grid gap-2">
      <button className="nb-button" disabled={disabled || busy} onClick={requestBorrow}>
        {busy ? "Submitting..." : "Request to borrow"}
      </button>
      {message && <p className="text-sm font-bold">{message}</p>}
    </div>
  );
}
