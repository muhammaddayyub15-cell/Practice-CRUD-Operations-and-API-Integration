'use client';

import { MOVIE_DUMMY } from "../utils/movie-dummy";
import { MovieCard } from "./movie-card";
import type { Movie } from "../types/movie.type";

type Props = {
  movies?: Movie[];
  onAddWatchlist?: (movie: Movie) => void; // 🔥 NEW
};

export function MovieCardList({ movies, onAddWatchlist }: Props) {
  const data = movies && movies.length > 0 ? movies : MOVIE_DUMMY;

  return (
    <section className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
      
      {data.length === 0 && (
        <p className="text-gray-400 col-span-full text-center">
          No movies available
        </p>
      )}

      {data.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onAddWatchlist={onAddWatchlist} // 🔥 forward ke card
        />
      ))}
    </section>
  );
}