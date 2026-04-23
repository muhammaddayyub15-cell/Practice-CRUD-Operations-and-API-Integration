interface MovieItemProps {
    movie: any;
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
    onToggleWatched: (id: number) => void;
}

export default function MovieItem({
    movie,
    onEdit,
    onDelete,
    onToggleWatched,
}: MovieItemProps) {
    return (
        <div
            className={`
                p-4 rounded-xl
                bg-white/5 backdrop-blur-md
                border border-white/10
                shadow-lg
                transition hover:scale-[1.03]
            `}
        >
            {/* TITLE */}
            <h3 className="text-lg font-semibold mb-1 line-clamp-2">
                {movie.title}
            </h3>

            {/* RATING */}
            <p className="text-yellow-400 text-sm mb-3">
                ⭐ {movie.rating ?? "-"} / 10
            </p>

            {/* ACTIONS */}
            <div className="flex flex-col gap-2">
                
                {/* TOGGLE */}
                <button
                    onClick={() => onToggleWatched(movie.id)}
                    className={`
                        py-1.5 rounded-md text-sm font-medium
                        transition
                        ${movie.watched
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-green-600 hover:bg-green-700"}
                    `}
                >
                    {movie.watched ? "Unwatch" : "Watch"}
                </button>

                {/* EDIT + DELETE */}
                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(movie.id)}
                        className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md text-sm"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(movie.id)}
                        className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 rounded-md text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}