const API_URL = "https://jsonplaceholder.typicode.com";

export const movieApi = {
    
    // GET
    async getWatchList() {
        const res = await fetch(`${API_URL}/posts`);
        if (!res.ok) throw new Error("Failed to fetch watchlist");
        return res.json();
    },

    // CREATE
    async addToWatchList(movie: any) {
        const res = await fetch(`${API_URL}/posts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(movie),
        });

        if (!res.ok) throw new Error("Failed to add movie");
        return res.json();
    },

    // UPDATE
    async updateMovie(id: number, data: any) {
        const res = await fetch(`${API_URL}/posts/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Failed to update movie");
        return res.json();
    },

    // DELETE
    async removeFromWatchlist(id: number) {
        const res = await fetch(`${API_URL}/posts/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) throw new Error("Failed to delete movie");
        return true;
    },
};