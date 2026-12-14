<template>
    <h2>Dina serier</h2>
    <p v-if="errorMessage">{{ errorMessage }}</p>
    <div class="series-container">
        <SeriesItem v-for="serie in series" :key="serie._id" :serie="serie" @delete-series="deleteSeries" />
    </div>
</template>

<script setup>
import SeriesItem from '@/components/SeriesItem.vue';
import { ref, onMounted } from 'vue';

const series = ref([])
const errorMessage = ref("")

onMounted(() => {
    getSeries();
})

const getSeries = async () => {
    try {
        const response = await fetch("/api/series");

        if (!response.ok) {
            throw new Error("Det gick inte att hämta serierna.");
        }

        const data = await response.json();
        series.value = data;

        for (const serie of series.value) {
            serie.posterUrl = await getTMDBImage(serie.title);
        }

    } catch (error) {
        console.log("There was an error: " + error);
        errorMessage.value = "Kunde inte hämta serierna. Försök igen senare.";
        series.value = [];
    }
}

// TMDB
const tmdbApiKey = import.meta.env.VITE_TMDB_API_KEY

const getTMDBImage = async (title) => {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/search/tv?query=${encodeURIComponent(title)}`,
            {
                headers: {
                    Authorization: `Bearer ${tmdbApiKey}`,
                    accept: 'application/json'
                }
            }
        )

        if (!response.ok) {
            throw new Error("Kunde inte hämta bild")
        }

        const data = await response.json()

        if (data.results.length > 0 && data.results[0].poster_path) {
            const posterUrl = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`
            return posterUrl;
        }

        return null;

    } catch (error) {
        console.error("TMDB-fel:", error)
        return null;
    }
}

const deleteSeries = async (id) => {
    try {
        const response = await fetch("/api/series/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Kunde inte radera serie")
        }

        errorMessage.value = "";
        console.log("Deleted succesfully");
        await getSeries();

    } catch (error) {
        console.error("Raderingsfel:", error)
        errorMessage.value = "Kunde inte radera serien. Försök igen.";
    }
}
</script>

<style scoped>
.series-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    padding: 20px;
}
</style>