
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function GameCard({ game }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden gap-0 p-0">

      {/* Game Cover */}
      <div className="aspect-square w-full overflow-hidden border-b-2 border-border">
        {game.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={game.image_url}
            alt={game.title}
            className="block h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl">
            🎲
          </div>
        )}
      </div>

      {/* Game Information */}
      <CardHeader className="p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {game.category || "Board Game"}
        </p>

        <CardTitle className="text-xl font-black">
          {game.title}
        </CardTitle>

        <CardDescription className="line-clamp-2">
          {game.description || "Ready for your next game night?"}
        </CardDescription>
      </CardHeader>

      {/* Stock */}
      <CardContent className="mt-auto px-4">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>Stock</span>
          <span>{game.stock} available</span>
        </div>
      </CardContent>

      {/* Action */}
      <CardFooter className="p-4">
        <Link href={`/games/${game.id}`} className="block w-full">
          <Button className="w-full">
            View Game →
          </Button>
        </Link>
      </CardFooter>

    </Card>
  );
}
