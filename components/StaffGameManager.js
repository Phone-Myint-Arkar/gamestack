
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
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

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function StaffGameManager({ initialGames }) {
  const [games, setGames] = useState(initialGames);

  const [form, setForm] = useState({
    title: "",
    description: "",
    stock: 1,
    image_url: "",
    min_players: "",
    max_players: "",
    play_time: "",
  });

  const [message, setMessage] = useState("");
  const [deletingGameId, setDeletingGameId] = useState(null);
  const [selectedGame, setSelectedGame] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  async function deleteGame() {
    if (!selectedGame) return;

    const game = selectedGame;
    setDeletingGameId(game.id);
    setDeleteError("");
    setMessage("");
    try {
      const res = await fetch(`/api/games/${game.id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        setDeleteError(data.error || "Could not delete game.");
        return;
      }

      setGames((currentGames) => currentGames.filter((item) => item.id !== game.id));
      setMessage(`${game.title} deleted from inventory.`);
      setSelectedGame(null);
    } catch {
      setDeleteError("Could not delete game. Please try again.");
    } finally {
      setDeletingGameId(null);
    }
  }

  async function addGame(e) {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        stock: Number(form.stock),
        min_players: form.min_players === "" ? null : Number(form.min_players),
        max_players: form.max_players === "" ? null : Number(form.max_players),
        play_time: form.play_time === "" ? null : Number(form.play_time),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return setMessage(data.error || "Could not add game");
    }

    setGames([data, ...games]);

    setForm({
      title: "",
      description: "",
      stock: 1,
      image_url: "",
      min_players: "",
      max_players: "",
      play_time: "",
    });

    setMessage("Game added successfully.");
  }

  const fields = [
    { name: "title", label: "Game title", placeholder: "Enter game title" },
    { name: "stock", label: "Stock quantity", placeholder: "Enter quantity", type: "number" },
    { name: "min_players", label: "Minimum players", placeholder: "e.g. 2", type: "number" },
    { name: "max_players", label: "Maximum players", placeholder: "e.g. 6", type: "number" },
    { name: "play_time", label: "Play time (minutes)", placeholder: "e.g. 45", type: "number" },
    { name: "image_url", label: "Picture URL", placeholder: "https://example.com/game-cover.jpg" },
  ];

  return (
    <>
    <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">

      {/* Add Game Form */}
      <Card className="h-fit border-2 border-black shadow-[5px_5px_0px_0px_#000]">
        <CardHeader className="border-b-2 border-black py-4">
          <CardTitle className="text-2xl font-black">
            Add a game.
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={addGame} className="grid gap-5">

            {fields.map((field) => (
              <Field key={field.name}>
                <FieldLabel className="font-bold">
                  {field.label}
                </FieldLabel>

                <Input
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  min={field.type === "number" ? "0" : undefined}
                  step={field.type === "number" ? "1" : undefined}
                  required={field.name === "title"}
                  value={form[field.name]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field.name]: e.target.value,
                    })
                  }
                />
              </Field>
            ))}

            <Field>
              <FieldLabel className="font-bold">
                Description
              </FieldLabel>

              <Textarea
                placeholder="Describe the board game..."
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
              />
            </Field>

            {/* Image Preview */}
            {form.image_url && (
              <div className="grid gap-2">
                <p className="text-sm font-bold">Image Preview</p>

                <img
                  src={form.image_url}
                  alt="Game preview"
                  className="h-40 w-full border-2 border-black bg-gray-100 object-contain"
                />
              </div>
            )}

            <Button type="submit" className="w-full">
              + Add to inventory
            </Button>

            {message && (
              <p className="text-sm font-bold" role="status">
                {message}
              </p>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Game Inventory */}
      <div className="grid content-start gap-4">
        <h2 className="text-2xl font-black">
          Current Inventory ({games.length})
        </h2>

        {games.map((game) => (
          <Card
            key={game.id}
            className="border-2 border-black shadow-[3px_3px_0px_0px_#000]"
          >
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                {game.image_url ? (
                  <img
                    src={game.image_url}
                    alt={game.title}
                    className="h-16 w-16 border-2 border-black object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center border-2 border-black bg-[#FFE08A] text-2xl">
                    ?
                  </div>
                )}

                <div>
                  <h3 className="font-black">{game.title}</h3>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="border-2 border-black bg-[#C9F2D0] px-3 py-1 text-sm font-black">
                  Stock: {game.stock}
                </span>
                <Button
                  type="button"
                  variant="neutral"
                  size="sm"
                  disabled={deletingGameId === game.id}
                  onClick={() => {
                    setDeleteError("");
                    setSelectedGame(game);
                  }}
                >
                  {deletingGameId === game.id ? "Deleting…" : "Delete"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {!games.length && (
          <p className="border-2 border-dashed border-black p-6 text-center font-bold">
            No games in inventory yet.
          </p>
        )}
      </div>

    </div>

    <AlertDialog
      open={!!selectedGame}
      onOpenChange={(open) => {
        if (!open && deletingGameId === null) setSelectedGame(null);
      }}
    >
      <AlertDialogContent className="rounded-md border-2 border-black shadow-[5px_5px_0px_0px_#000]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-black">
            Delete game?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete <b>{selectedGame?.title}</b> from the inventory? This action cannot be undone.
          </AlertDialogDescription>
          {deleteError && (
            <p className="text-sm font-bold text-red-700" role="alert">
              {deleteError}
            </p>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={deletingGameId !== null}
            className="border-2 border-black font-bold shadow-[3px_3px_0px_0px_#000]"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault();
              deleteGame();
            }}
            disabled={deletingGameId !== null}
            className="border-2 border-black bg-red-400 font-bold text-black shadow-[3px_3px_0px_0px_#000] hover:bg-red-500"
          >
            {deletingGameId !== null ? "Deleting…" : "Yes, delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
