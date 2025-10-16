"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "./server";

export async function addMovieToWatchedList(movieId: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("watched_movies")
    .insert({ movie_id: movieId });

  if (error) {
    console.error("Error adding movie:", error);
    return { error: "Could not add movie to list." };
  }

  // Revalidate the cache for the watched page to show the new movie immediately
  revalidatePath("/watched");
  revalidatePath("/");
  return { success: true };
}

export async function removeMovieFromWatchedList(movieId: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("watched_movies")
    .delete()
    .eq("movie_id", movieId);

  if (error) {
    console.error("Error removing movie:", error);
    return { error: "Could not remove movie from list." };
  }

  // Revalidate the cache for the watched page
  revalidatePath("/watched");
  revalidatePath("/");
  return { success: true };
}

export async function getWatchedMovies() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("watched_movies")
    .select("movie_id")
    .order("movie_id", { ascending: true });

  if (error) {
    console.error("Error fetching watched movies:", error);
    return [];
  }

  return data.map((row) => row.movie_id);
}

export async function isMovieWatched(movieId: number): Promise<boolean> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("watched_movies")
    .select("movie_id")
    .eq("movie_id", movieId)
    .single();

  if (error) {
    return false;
  }

  return !!data;
}
