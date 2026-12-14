<template>
    <h2>Serier</h2>
    <p v-if="errorMessage">{{ errorMessage }}</p>
    <div class="series-container">
        <SeriesItem v-for="serie in series" :key="serie._id" :serie="serie" />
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

    } catch (error) {
        console.log("There was an error: " + error);
        errorMessage.value = "Kunde inte hämta serierna. Försök igen senare.";
        series.value = [];
    }
}
</script>

<style scoped>
.series-container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}
</style>