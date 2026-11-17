
"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import GameCard from "@/components/GameCard";
import { Input } from "@/components/ui/input";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function GameCatalog() {
  const [games, setGames] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const gamesPerPage = 9;

  useEffect(() => {
    fetch("/api/games")
      .then((res) => res.json())
      .then((data) => setGames(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = games.filter((game) =>
    `${game.title} ${game.category || ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / gamesPerPage);

  const startIndex = (currentPage - 1) * gamesPerPage;

  const currentGames = filtered.slice(
    startIndex,
    startIndex + gamesPerPage
  );

  // Generate page numbers with ellipsis
  function getPageNumbers() {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }

  return (
    <div>
      {/* Search */}
      <Input
        className="mb-6 max-w-md"
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setCurrentPage(1);
        }}
        placeholder="Search board games..."
      />

      {loading ? (
        <p>Loading games...</p>
      ) : filtered.length ? (
        <>
          {/* Game Grid */}
          <AnimatePresence mode="wait">
  <motion.div
    key={currentPage + query}
    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  >
    {currentGames.map((game, index) => (
      <motion.div
        key={game.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          y: -6,
          x: -3,
          scale: 1.02,
        }}
        whileTap={{ scale: 0.98 }}
        transition={{
          duration: 0.2,
          delay: index * 0.05,
        }}
      >
        <GameCard game={game} />
      </motion.div>
    ))}
  </motion.div>
</AnimatePresence>

          {/* Neo Pagination */}
          {totalPages > 1 && (
            <div className="mt-10">
              <Pagination>
                <PaginationContent>

                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((page) => Math.max(1, page - 1));
                      }}
                      aria-disabled={currentPage === 1}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {getPageNumbers().map((page, index) => (
                    <PaginationItem key={`${page}-${index}`}>
                      {page === "..." ? (
                        <PaginationEllipsis />
                      ) : (
                        <PaginationLink
                          href="#"
                          isActive={currentPage === page}
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage(page);
                          }}
                        >
                          {page}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((page) =>
                          Math.min(totalPages, page + 1)
                        );
                      }}
                      aria-disabled={currentPage === totalPages}
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                </PaginationContent>
              </Pagination>
            </div>
          )}

          <p className="mt-4 text-center text-sm font-medium">
            Showing {startIndex + 1}–
            {Math.min(startIndex + gamesPerPage, filtered.length)}
            {" "}of {filtered.length} games
          </p>
        </>
      ) : (
        <p>No games found. Add games through the staff inventory page.</p>
      )}
    </div>
  );
}
