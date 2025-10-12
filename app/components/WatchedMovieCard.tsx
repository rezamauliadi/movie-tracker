"use client";

import { useTransition } from "react";
import Image from "next/image";
import { Star, Trash2 } from "lucide-react";
import type { MovieDetails } from "@/lib/tmdb";
import { removeMovieFromWatchedList } from "@/lib/supabase/actions";

interface WatchedMovieCardProps {
  movie: MovieDetails;
}

export default function WatchedMovieCard({ movie }: WatchedMovieCardProps) {
  const [isPending, startTransition] = useTransition();

  const handleRemove = async () => {
    if (confirm(`Remove "${movie.title}" from your watched list?`)) {
      startTransition(async () => {
        await removeMovieFromWatchedList(movie.id);
      });
    }
  };

  return (
    <div className="group">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800 shadow-lg">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-medium">
            {movie.vote_average.toFixed(1)}
          </span>
        </div>

        {/* Remove Button */}
        <button
          type="button"
          onClick={handleRemove}
          disabled={isPending}
          className="absolute bottom-2 right-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-500 text-white rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-sm font-medium transition-all opacity-0 group-hover:opacity-100 shadow-lg"
        >
          {isPending ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
          <span>Remove</span>
        </button>
      </div>

      {/* Movie Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 text-sm leading-tight">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {new Date(movie.release_date).getFullYear()}
        </p>
      </div>
    </div>
  );
}
