
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function UserManager({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  // Change user role
  async function changeRole(id, role) {
    try {
      const res = await fetch("/api/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Could not update role");
        return;
      }

      setUsers(current =>
        current.map(user =>
          user.id === id ? { ...user, role } : user
        )
      );

      setMessage("Role updated.");
    } catch {
      setMessage("Something went wrong.");
    }
  }

  // Delete user
  async function deleteUser() {
    if (!selectedUser) return;

    const id = selectedUser.id;

    setDeleting(id);
    setMessage("");

    try {
      const res = await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Could not delete user");
        return;
      }

      setUsers(current =>
        current.filter(user => user.id !== id)
      );

      setMessage("User deleted successfully.");
      setSelectedUser(null);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      {/* User List */}
      <div className="nb-card divide-y-2 divide-black">

        {message && (
          <p className="p-3 text-sm font-bold">
            {message}
          </p>
        )}

        {users.map(user => (
          <div
            key={user.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            {/* User Information */}
            <div>
              <b>{user.fullname}</b>
              <p className="text-sm">{user.email}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2">

              <select
                className="nb-input max-w-36"
                value={user.role}
                onChange={e =>
                  changeRole(user.id, e.target.value)
                }
                disabled={deleting !== null}
              >
                <option value="member">Member</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>

              <Button
                onClick={() => setSelectedUser(user)}
                disabled={deleting !== null}
                className="bg-red-400"
              >
                Delete
              </Button>

            </div>
          </div>
        ))}

        {users.length === 0 && (
          <p className="p-6 text-center font-bold">
            No users found.
          </p>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!selectedUser}
        onOpenChange={(open) => {
          if (!open && deleting === null) {
            setSelectedUser(null);
          }
        }}
      >
        <AlertDialogContent className="rounded-md border-2 border-black shadow-[5px_5px_0px_0px_#000]">

          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-black">
              Delete User?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <b>{selectedUser?.fullname}</b>?
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>


<AlertDialogFooter>
  <AlertDialogCancel
    disabled={deleting !== null}
    className="border-2 border-black font-bold shadow-[3px_3px_0px_0px_#000]"
  >
    Cancel
  </AlertDialogCancel>

  <AlertDialogAction
    onClick={(e) => {
      e.preventDefault();
      deleteUser();
    }}
    disabled={deleting !== null}
    className="border-2 border-black bg-red-400 font-bold text-black shadow-[3px_3px_0px_0px_#000] hover:bg-red-500"
  >
    {deleting !== null ? "Deleting..." : "Yes, Delete"}
  </AlertDialogAction>
</AlertDialogFooter>


        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
