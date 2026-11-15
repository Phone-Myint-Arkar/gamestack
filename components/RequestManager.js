
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function RequestManager({ initialRequests }) {
  const [items, setItems] = useState(initialRequests);
  const [message, setMessage] = useState("");

  async function updateStatus(id, status) {
    const res = await fetch(`/api/borrowings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    const data = await res.json();

    if (!res.ok) return setMessage(data.error || "Update failed");

    setItems(items.map(item =>
      item.id === id ? { ...item, status } : item
    ));

    setMessage("Request updated.");
  }

  const statusStyles = {
    pending: "bg-[#FFE08A] text-black",
    approved: "bg-[#B9E5FF] text-black",
    rejected: "bg-[#FFC6C6] text-black",
    borrowed: "bg-[#D9C9FF] text-black",
    returned: "bg-[#C9F2D0] text-black",
    cancelled: "bg-gray-200 text-black",
  };

  return (
    <div className="grid gap-4">
      {message && <p className="font-bold">{message}</p>}

      {items.map(item => (
        <article
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-4 border-2 border-black bg-white p-4 shadow-[3px_3px_0px_0px_#000]"
        >
          <div className="space-y-2">
            <h2 className="text-lg font-black">
              {item.game_title}
            </h2>

            <p className="text-sm">
              {item.fullname} · Qty {item.quantity}
            </p>

            <Badge
              className={`border-2 border-black font-bold uppercase ${statusStyles[item.status] || "bg-gray-200 text-black"}`}
            >
              {item.status}
            </Badge>
          </div>

          {item.status === "pending" && (
            <div className="flex gap-2">
              <Button
                className="nb-button"
                onClick={() => updateStatus(item.id, "approved")}
              >
                Approve
              </Button>

              <Button
                className="nb-button bg-[#FFC6C6]"
                onClick={() => updateStatus(item.id, "rejected")}
              >
                Reject
              </Button>
            </div>
          )}

          {item.status === "approved" && (
            <Button
              className="nb-button"
              onClick={() => updateStatus(item.id, "borrowed")}
            >
              Mark borrowed
            </Button>
          )}

          {item.status === "borrowed" && (
            <Button
              className="nb-button"
              onClick={() => updateStatus(item.id, "returned")}
            >
              Mark returned
            </Button>
          )}
        </article>
      ))}

      {!items.length && <p>No borrowing requests yet.</p>}
    </div>
  );
}
