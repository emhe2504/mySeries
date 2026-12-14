
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Hämta serieaffisch från TMDB
app.get("/api/tmdb/:title", async (req, res) => {
    try {
        const title = req.params.title;
        const token = process.env.TMDB_API_KEY;

        if (!token) {
            throw new Error("TMDB-token saknas");
        }

        const response = await fetch(
            `https://api.themoviedb.org/3/search/tv?query=${encodeURIComponent(title)}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Kunde inte hämta information från TMDB");
        }

        const data = await response.json();

        if (data.results.length > 0 && data.results[0].poster_path) {
            const posterUrl = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`;
            return res.json({ posterUrl });
        }

        res.json({ posterUrl: null });

    } catch (error) {
        console.error("TMDB-fel:", error);
        res.status(500).json({ error: "Kunde inte hämta serieaffischen." });
    }
});

app.listen(PORT, () => {
    console.log(`Servern körs på port ${PORT}`);
});
