import MovieList from "@/components/shared/MovieList";

import { getWatchedMovies } from "@/lib/supabase/actions";
import { getPopularMovies } from "@/lib/tmdb";

export default async function Home() {
  const [movies, watchedMovieIds] = await Promise.all([
    getPopularMovies(),
    getWatchedMovies(),
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <MovieList initialMovies={movies} watchedMovieIds={watchedMovieIds} />
    </div>
  );
}
