import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-black bg-[#FFE08A]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-5 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-black">GameStack.</h2>
          <p className="mt-2 max-w-xs text-sm font-medium">
            Discover. Borrow. Play.
            Your next game night starts here.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="mb-3 font-black uppercase">Explore</h3>
          <div className="flex flex-col items-start gap-2 text-sm font-bold">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/games" className="hover:underline">Game Library</Link>
            <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="mb-3 font-black uppercase">About GameStack</h3>
          <p className="text-sm">
            A board game borrowing platform built to bring people together
            through games and shared experiences.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t-2 border-black px-6 py-4">
        <div className="mx-auto flex max-w-7xl text-sm font-bold">
          <p>© {new Date().getFullYear()} GameStack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}