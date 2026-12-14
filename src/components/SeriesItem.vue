<!-- Komponent för varje serie -->
<template>
    <article>
        <h3 class="henny-penny">{{ serie.title }}</h3>

        <img v-if="serie.posterUrl" :src="serie.posterUrl" :alt="`Affisch för ${serie.title}`">
        <img v-else src="/images/noPosterImg.jpg" alt="Panda med hörlurar sittande på en tv">

        <!-- Visar olika innehåll beroende på seriens värden -->
        <div class="article-text">
            <p v-if="serie.haveSeen"><strong>Har kollat: </strong>Absolut!</p>
            <p v-else>Ej sett än, måste se!</p>

            <p v-if="serie.rating === 0"><strong>Betyg: </strong> -</p>
            <p v-else-if="serie.rating === 1"><strong>Betyg: </strong>{{ serie.rating }} &#128533;</p>
            <p v-else-if="serie.rating === 2"><strong>Betyg: </strong>{{ serie.rating }} &#128528;</p>
            <p v-else-if="serie.rating === 3"><strong>Betyg: </strong>{{ serie.rating }} &#128525;</p>
            <p v-else><strong>Betyg: </strong>Okänt</p>
            <p>{{ serie.comment }}</p>
        </div>
        <button @click="$emit('deleteSeries', serie._id)">Radera serie</button>
    </article>
</template>

<script setup>
//Tar emot information från föräldrakomponent
defineProps({
    serie: Object
})

//Deklarerar händelsen "deleteSeries"
defineEmits(["deleteSeries"]);
</script>

<style>
article {
    width: 100%;
    min-height: 300px;
    border: 1px solid white;
    border-radius: 5px;
    padding: 2px 10px 10px 10px;
    display: flex;
    flex-direction: column;
}

article img {
    border-radius: 5px;
    margin-bottom: 10px;
}

.article-text {
    margin-bottom: 2em;
}

article h3 {
    text-align: center;
}

article button {
    margin-top: auto;
    padding: 10px 0;
    background-color: #360909;
    border: 1px solid white;
    color: white;
    border-radius: 5px;
}

article button:hover {
    background-color: #220606;
}

@media (max-width: 700px) {
    article {
        font-size: 14px;
    }

    article h3 {
        font-size: 20px;
    }
}
</style>