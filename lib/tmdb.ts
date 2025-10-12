// Define the shape of a movie object from the TMDB API
export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export interface MovieDetails extends Movie {
  overview: string;
  genres: { id: number; name: string }[];
  runtime: number;
}

const TMDB_BASE_URL = process.env.TMDB_BASE_URL;
const TMDB_ACCESS_TOKEN = process.env.TMDB_API_ACCESS_TOKEN;

// const IMG_BASE_URL = "https://media.themoviedb.org/t/p/w600_and_h900_bestv2";

// A helper function to make fetch requests to TMDB
async function fetchFromTMDB<T>(endpoint: string): Promise<T> {
  if (!TMDB_ACCESS_TOKEN) {
    throw new Error("TMDB access token is not configured!");
  }

  const url = `${TMDB_BASE_URL}/${endpoint}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
      "Content-Type": "application/json;charset=utf-8",
    },
    // Use Next.js caching to improve performance
    next: {
      revalidate: 3600, // Revalidate every hour
    },
  });

  if (!response.ok) {
    console.error(await response.json());
    throw new Error(`Failed to fetch from TMDB endpoint: ${endpoint}`);
  }

  return response.json() as Promise<T>;
}

// Get a list of popular movies
export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<{ results: Movie[] }>("movie/popular");
  return data.results;
}

// Get the details for a single movie
export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  return fetchFromTMDB<MovieDetails>(`movie/${movieId}`);
}

// Search for movies by query
export async function searchMovies(query: string): Promise<Movie[]> {
  if (!query.trim()) {
    return [];
  }
  const encodedQuery = encodeURIComponent(query);
  const data = await fetchFromTMDB<{ results: Movie[] }>(
    `search/movie?query=${encodedQuery}`,
  );
  return data.results;
}
