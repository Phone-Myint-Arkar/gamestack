"use client";

import { useState } from "react";

export default function UserManager({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [message, setMessage] = useState("");

  async function changeRole(id, role) {
    const res = await fetch("/api/users", {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role }),
    });
    const data = await res.json();
    if (!res.ok) return setMessage(data.error || "Could not update role");
    setUsers(users.map(user => user.id === id ? { ...user, role } : user));
    setMessage("Role updated.");
  }

  return <div className="nb-card divide-y-2 divide-black">
    {message && <p className="p-3 text-sm font-bold">{message}</p>}
    {users.map(user => <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
      <div><b>{user.fullname}</b><p className="text-sm">{user.email}</p></div>
      <select className="nb-input max-w-36" value={user.role} onChange={e => changeRole(user.id, e.target.value)}>
        <option value="member">Member</option><option value="staff">Staff</option><option value="admin">Admin</option>
      </select>
    </div>)}
  </div>;
}
