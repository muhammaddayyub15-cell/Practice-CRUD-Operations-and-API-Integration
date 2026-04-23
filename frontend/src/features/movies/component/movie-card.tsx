'use client';

import { Star, Heart } from "lucide-react";
import { Movie } from "../types/movie.type";

type MovieCardProps = {
  movie: Movie;
  onAddWatchlist?: (movie: Movie) => void; // 🔥 NEW
};

export function MovieCard({ movie, onAddWatchlist }: MovieCardProps) {
  return (
    <article className="group relative cursor-pointer overflow-hidden rounded-3xl bg-gray-800 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
      
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/95 via-slate-900/70 to-slate-900/5 p-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        
        <div className="flex w-full translate-y-4 flex-col gap-3.5 transition-transform duration-300 group-hover:translate-y-0">
          
          {/* TOP */}
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/15 px-3 py-2 text-sm font-bold text-yellow-300 backdrop-blur-md">
              <Star size={16} fill="currentColor" />
              {movie.rating}
            </span>

            {/* 🔥 WATCHLIST BUTTON */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // 🔥 penting!
                onAddWatchlist?.(movie);
              }}
              className="rounded-full bg-white/10 p-2 backdrop-blur-md hover:bg-red-600 transition"
            >
              <Heart size={16} />
            </button>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[20px] font-bold text-white line-clamp-2">
              {movie.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {movie.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-slate-50 backdrop-blur-md"
                >
                  {category}
                </span>
              ))}
            </div>

            <button
              className="mt-1 rounded-2xl bg-yellow-300 px-4 py-3 text-sm font-bold text-slate-900 hover:-translate-y-1 transition"
              onClick={(e) => e.stopPropagation()}
            >
              ▶ Watch Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}