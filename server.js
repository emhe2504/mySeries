
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = "https://lab-2-2-dt193g-hapi.onrender.com";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, "dist");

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

// Vidarebefordra anrop till vårt serie-API
app.use("/api/series", async (req, res) => {
    try {
        const apiPath = req.originalUrl.replace(/^\/api/, "");
        const response = await fetch(`${API_URL}${apiPath}`, {
            method: req.method,
            headers: {
                "Content-Type": "application/json"
            },
            body: ["GET", "HEAD"].includes(req.method)
                ? undefined
                : JSON.stringify(req.body)
        });

        const data = await response.text();

        res.status(response.status);

        const contentType = response.headers.get("content-type");
        if (contentType) {
            res.set("Content-Type", contentType);
        }

        res.send(data);

    } catch (error) {
        console.error("API-fel:", error);
        res.status(500).json({ error: "Kunde inte kontakta serie-API:et." });
    }
});

// Servera den byggda Vue-applikationen
app.use(express.static(distPath));

// Skicka Vue till alla övriga sidadresser
app.use((req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servern körs på port ${PORT}`);
});
