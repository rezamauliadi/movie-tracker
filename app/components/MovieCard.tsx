"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Star, Check, Plus } from "lucide-react";
import type { Movie } from "@/lib/tmdb";
import { addMovieToWatchedList } from "@/lib/supabase/actions";

interface MovieCardProps {
  movie: Movie;
  isWatched?: boolean;
}

export default function MovieCard({
  movie,
  isWatched = false,
}: MovieCardProps) {
  const [watched, setWatched] = useState(isWatched);
  const [isPending, startTransition] = useTransition();

  const handleAddToWatched = async () => {
    startTransition(async () => {
      const result = await addMovieToWatchedList(movie.id);
      if (result.success) {
        setWatched(true);
      }
    });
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

        {/* Add to Watched Button */}
        {!watched ? (
          <button
            type="button"
            onClick={handleAddToWatched}
            disabled={isPending}
            className="absolute bottom-2 right-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-sm font-medium transition-all opacity-0 group-hover:opacity-100 shadow-lg"
          >
            {isPending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            <span>Watch</span>
          </button>
        ) : (
          <div className="absolute bottom-2 right-2 bg-green-600 text-white rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-sm font-medium shadow-lg">
            <Check className="w-4 h-4" />
            <span>Watched</span>
          </div>
        )}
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
