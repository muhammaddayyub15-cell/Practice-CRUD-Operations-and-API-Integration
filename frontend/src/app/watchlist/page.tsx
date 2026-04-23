'use client';

import { useEffect, useState } from "react";
import MovieForm from "@/features/watchlist/components/MovieForm";
import MovieItem from "@/features/watchlist/components/MovieItem";
import { movieApi } from "@/lib/movieApi";

type Movie = {
    id: number;
    title: string;
    rating: number;
    watched: boolean;
};

export default function WatchListPage() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

    // 🔥 GET DATA (FIXED)
    useEffect(() => {
        movieApi.getWatchList().then((data: any[]) => {
            const mapped: Movie[] = data.slice(0, 12).map((item) => ({
                id: item.id,
                title: item.title,
                rating: 8, // ✅ FIX (no random)
                watched: false,
            }));

            setMovies(mapped);
        });
    }, []);

    // 🔥 ADD
    const handleAdd = async (newMovie: any) => {
        await movieApi.addToWatchList(newMovie);

        const newData: Movie = {
            id: Date.now(), // ✅ local id
            title: newMovie.title,
            rating: newMovie.personalRating,
            watched: false,
        };

        setMovies(prev => [...prev, newData]);
    };

    // 🔥 UPDATE
    const handleUpdate = async (id: number, data: Partial<Movie>) => {
        await movieApi.updateMovie(id, data);

        setMovies(prev =>
            prev.map(movie =>
                movie.id === id ? { ...movie, ...data } : movie
            )
        );

        setEditingMovie(null);
    };

    // 🔥 DELETE
    const handleDelete = async (id: number) => {
        await movieApi.removeFromWatchlist(id);
        setMovies(prev => prev.filter(movie => movie.id !== id));
    };

    // 🔥 EDIT
    const handleEdit = (id: number) => {
        const movie = movies.find(m => m.id === id) || null;
        setEditingMovie(movie);
    };

    return (
        <div className="text-white p-6">
            <h1 className="text-2xl font-bold mb-4">My Watchlist</h1>

            <MovieForm
                onSubmit={
                    editingMovie
                        ? (data) => handleUpdate(editingMovie.id, data)
                        : handleAdd
                }
                initialData={editingMovie}
                onCancel={() => setEditingMovie(null)}
            />

            {/* EMPTY STATE */}
            {movies.length === 0 && (
                <p className="text-gray-400 mt-6">No movies yet</p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                {movies.map((movie) => (
                    <MovieItem
                        key={movie.id}
                        movie={movie}
                        onEdit={() => handleEdit(movie.id)}
                        onDelete={() => handleDelete(movie.id)}
                        onToggleWatched={() =>
                            handleUpdate(movie.id, {
                                watched: !movie.watched,
                            })
                        }
                    />
                ))}
            </div>
        </div>
    );
}