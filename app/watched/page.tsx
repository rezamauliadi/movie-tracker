import { ArrowLeft, Film } from "lucide-react";

import Link from "next/link";

import { Button } from "@/components/ui/Button";

import WatchedMovieCard from "@/components/shared/WatchedMovieCard";

import { getWatchedMovies } from "@/lib/supabase/actions";
import { getMovieDetails } from "@/lib/tmdb";

export default async function WatchedPage() {
  const watchedMovieIds = await getWatchedMovies();

  // Fetch details for each watched movie
  const moviesPromises = watchedMovieIds.map((id) => getMovieDetails(id));
  const movies = await Promise.all(moviesPromises);

  // Sort by title
  const sortedMovies = movies.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
                <Link href="/">
                  <ArrowLeft />
                  Back to Movies
                </Link>
              </Button>
              <h1 className="text-3xl font-bold tracking-tight">
                My Watched List
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Your personal movie collection
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Movies You've Watched
          </h2>
          <p className="text-muted-foreground mt-2">
            {sortedMovies.length} movie{sortedMovies.length !== 1 ? "s" : ""} in
            your collection
          </p>
        </div>

        {/* Movie Grid */}
        {sortedMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {sortedMovies.map((movie) => (
              <WatchedMovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="rounded-full bg-muted p-6 mb-4">
              <Film className="size-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No movies yet</h3>
            <p className="text-muted-foreground text-center mb-6 max-w-sm">
              You haven't watched any movies yet. Start exploring and add movies
              to your collection!
            </p>
            <Button asChild size="lg">
              <Link href="/">Browse Movies</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
