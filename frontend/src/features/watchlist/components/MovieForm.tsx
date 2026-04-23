import { useState, useEffect } from "react";

interface MovieFormProps {
    onSubmit: (data: any) => void;
    initialData?: any;
    onCancel: () => void;
}

export default function MovieForm({
    onSubmit,
    initialData,
    onCancel,
}: MovieFormProps) {

    const [title, setTitle] = useState("");
    const [rating, setRating] = useState(0);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || "");
            setRating(initialData.rating || 0); // ✅ FIX
        } else {
            setTitle("");
            setRating(0);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        onSubmit({
            title,
            rating, // ✅ FIX
            watched: initialData?.watched ?? false,
        });

        if (!initialData) {
            setTitle("");
            setRating(0);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="
                flex flex-col md:flex-row gap-3
                bg-white/5 backdrop-blur-md
                border border-white/10
                p-4 rounded-xl
                shadow-lg
                max-w-2xl
            "
        >
            {/* TITLE */}
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Movie title..."
                className="
                    flex-1 px-3 py-2 rounded-md
                    bg-gray-800 text-white
                    border border-gray-600
                    focus:outline-none focus:ring-2 focus:ring-red-500
                "
                required
            />

            {/* RATING */}
            <input
                type="number"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                placeholder="Rating (0-10)"
                min="0"
                max="10"
                className="
                    w-32 px-3 py-2 rounded-md
                    bg-gray-800 text-white
                    border border-gray-600
                    focus:outline-none focus:ring-2 focus:ring-yellow-400
                "
                required
            />

            {/* BUTTONS */}
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="
                        px-4 py-2 rounded-md
                        bg-red-600 hover:bg-red-700
                        text-white font-semibold
                        transition
                    "
                >
                    {initialData ? "Update" : "Add"}
                </button>

                {initialData && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="
                            px-4 py-2 rounded-md
                            bg-gray-600 hover:bg-gray-700
                            text-white
                            transition
                        "
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}