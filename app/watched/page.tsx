import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getWatchedMovies } from "@/lib/supabase/actions";
import { getMovieDetails } from "@/lib/tmdb";
import WatchedMovieCard from "@/app/components/WatchedMovieCard";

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
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-6">
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Movies</span>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Watched List
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Movies You've Watched
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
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
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              You haven't watched any movies yet.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Browse Movies
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
