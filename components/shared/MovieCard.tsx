"use client";

import { Check, LaptopMinimalCheck, Loader2, Star } from "lucide-react";
import { useState, useTransition } from "react";

import Image from "next/image";

import { Button } from "@/components/ui/Button";

import { Rating } from "@/components/shared/Rating";

import { addMovieToWatchedList } from "@/lib/supabase/actions";
import type { Movie } from "@/lib/tmdb";
import { cn } from "@/lib/utils";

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
    <div className="group relative">
      <Rating
        percentage={Math.round(movie.vote_average * 10)}
        size="sm"
        className="absolute -top-2 -right-2 z-10"
      />

      <div className="relative aspect-[2/3] rounded-3xl overflow-hidden bg-muted shadow-md ring-1 ring-border transition-all hover:shadow-xl hover:ring-ring">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover transition-transform group-hover:scale-102"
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
        <div
          className={cn(
            "absolute inset-0",
            "bg-gradient-to-t from-black/90 via-black/50 to-transparent",
            "opacity-0 transition-opacity duration-300",
            "group-hover:opacity-100",
          )}
        />

        <div
          className={cn(
            "absolute bottom-2",
            "flex items-end justify-between",
            "w-full px-4 pb-2",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          )}
        >
          {/* Movie Info */}
          <div className="mt-3 space-y-1">
            <h3 className="text-sm text-white font-semibold line-clamp-2 leading-tight">
              {movie.title}
            </h3>
            <p className="text-xs text-white/80">
              {new Date(movie.release_date).getFullYear()}
            </p>
          </div>

          {/* Add to Watched Button */}
          {!watched ? (
            <Button
              size="sm"
              onClick={handleAddToWatched}
              disabled={isPending}
              className={cn("size-10 shadow-lg")}
            >
              {isPending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <LaptopMinimalCheck className="size-5" />
              )}
            </Button>
          ) : (
            <div className="absolute bottom-2 right-2 bg-green-600 hover:bg-green-600 text-white rounded-md px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium shadow-lg">
              <Check className="size-3.5" />
              <span>Watched</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
