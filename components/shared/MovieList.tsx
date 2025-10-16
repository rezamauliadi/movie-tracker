"use client";

import { Eye, Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import type { Movie } from "@/lib/tmdb";

import MovieCard from "./MovieCard";

interface MovieListProps {
  initialMovies: Movie[];
  watchedMovieIds: number[];
}

export default function MovieList({
  initialMovies,
  watchedMovieIds,
}: MovieListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [isSearching, setIsSearching] = useState(false);

  // Debounced search effect
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        try {
          const response = await fetch(
            `/api/search?query=${encodeURIComponent(searchQuery)}`,
          );
          const data = await response.json();
          setMovies(data.results || []);
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setIsSearching(false);
        }
      } else {
        // Reset to initial movies when search is cleared
        setMovies(initialMovies);
      }
    }, 500); // 500ms debounce time

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, initialMovies]);

  return (
    <>
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Movie Tracker
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Discover and track your favorite movies
              </p>
            </div>
            <Button asChild size="default">
              <Link href="/watched">
                <Eye />
                My Watched List
              </Link>
            </Button>
          </div>

          {/* Search Box */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
            <Input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10"
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 size-4 animate-spin text-muted-foreground" />
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : "Popular Movies"}
          </h2>
          <p className="text-muted-foreground mt-2">
            {searchQuery
              ? `Found ${movies.length} movie${movies.length !== 1 ? "s" : ""}`
              : "Discover the most popular movies right now"}
          </p>
        </div>

        {/* Movie Grid */}
        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isWatched={watchedMovieIds.includes(movie.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24">
            <p className="text-muted-foreground text-lg mb-4">
              {searchQuery
                ? "No movies found. Try a different search."
                : "No movies available."}
            </p>
          </div>
        )}
      </main>
    </>
  );
}
