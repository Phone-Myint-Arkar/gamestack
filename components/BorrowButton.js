"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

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
    <Drawer>
     <DrawerTrigger render={<Button className="w-full">Request to borrow</Button>}>Request to borrow</DrawerTrigger>
     <DrawerContent>
    <div className="mx-auto w-[300px]">
      <DrawerHeader>
        <DrawerTitle>Request to borrow</DrawerTitle>
        <DrawerDescription>
          Are you sure you want to request to borrow this game?
        </DrawerDescription>
      </DrawerHeader>
       <DrawerFooter className="grid grid-cols-2">
      <Button disabled={disabled || busy} onClick={requestBorrow}>
        {busy ? "Submitting..." : "Borrow!"}
      </Button>
      {message && <p className="text-sm font-bold">{message}</p>}
            <DrawerClose
              render={
                <Button
                  className="bg-secondary-background text-foreground"
                  variant="noShadow"
                />
              }
            >
              Cancel
            </DrawerClose> 
        </DrawerFooter>
    </div>
    </DrawerContent>
    </Drawer>
  );
}
