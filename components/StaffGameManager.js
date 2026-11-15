
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";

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
    category: "",
    stock: 1,
    image_url: "",
  });

  const [message, setMessage] = useState("");

  async function addGame(e) {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        stock: Number(form.stock),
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
      category: "",
      stock: 1,
      image_url: "",
    });

    setMessage("Game added successfully.");
  }

  const fields = [
    { name: "title", label: "Game title", placeholder: "Enter game title" },
    { name: "category", label: "Category", placeholder: "e.g. Strategy, Party" },
    { name: "stock", label: "Stock quantity", placeholder: "Enter quantity", type: "number" },
    { name: "image_url", label: "Picture URL", placeholder: "https://example.com/game-cover.jpg" },
  ];

  return (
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
                  <p className="text-sm text-muted-foreground">
                    {game.category || "Board Game"}
                  </p>
                </div>
              </div>

              <span className="shrink-0 border-2 border-black bg-[#C9F2D0] px-3 py-1 text-sm font-black">
                Stock: {game.stock}
              </span>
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
  );
}
