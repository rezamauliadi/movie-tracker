"use client";

import { Loader2, Star, Trash2 } from "lucide-react";
import { useTransition } from "react";

import Image from "next/image";

import { Button } from "@/components/ui/Button";

import { removeMovieFromWatchedList } from "@/lib/supabase/actions";
import type { MovieDetails } from "@/lib/tmdb";
import { cn } from "@/lib/utils";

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
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-muted shadow-md ring-1 ring-border transition-all hover:shadow-xl hover:ring-ring">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No Image
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1 shadow-lg">
          <Star className="size-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-xs font-semibold">
            {movie.vote_average.toFixed(1)}
          </span>
        </div>

        {/* Overlay gradient for better button visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Remove Button */}
        <Button
          variant="destructive"
          size="sm"
          onClick={handleRemove}
          disabled={isPending}
          className={cn(
            "absolute bottom-2 right-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity",
          )}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <Trash2 />}
          Remove
        </Button>
      </div>

      {/* Movie Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-semibold line-clamp-2 text-sm leading-tight">
          {movie.title}
        </h3>
        <p className="text-xs text-muted-foreground">
          {new Date(movie.release_date).getFullYear()}
        </p>
      </div>
    </div>
  );
}
