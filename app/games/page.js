import GameCatalog from "@/components/GameCatalog";
export default function GamesPage() {
  return <section>
    <p className="text-sm font-bold uppercase tracking-widest">Browse the shelf</p>
    <h1 className="mb-6 text-4xl font-black">Game library.</h1><GameCatalog />
  </section>;
}
