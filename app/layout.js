import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "GameStack",
  description: "Board-game club borrowing and inventory system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto min-h-[calc(100vh-72px)] max-w-6xl px-5 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
