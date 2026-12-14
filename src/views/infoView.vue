<!-- Vyn som visas på informationssidan -->
<template>
    <h2>Information om uppgiften</h2>

    <article>
        <h3>Vue.js</h3>
        <p>Jag tycker det här har varit en väldigt rolig uppgift och det mesta har gått väldigt bra. Materialet i
            kurswebbplatsen har varit väldigt användbart för att förstå uppgiften och Vue.js.</p>
        <p>Upplevelser och lösningar:</p>
        <ul>
            <li>Jag tror att jag hade kunnat uppleva det svårare om jag skulle lära mig Vue.js helt själv, men jag har
                uppskattat materialet i kurswebbplatsen och därmed inte upplevt något som svårt.</li>
            <li>Det gick bra att komma igång. Jag installerade Vue som ett npm-paket. När allt väl var installerat var
                det bara att sätta igång med utvecklingen.</li>
            <li>Jag kan absolut tänka mig att arbeta med Vue.js igen. Det har varit väldigt roligt och lärorikt. Jag
                tycker absolut att det är ett bra frontend-ramverk. Ramverket har många smarta inbyggda funktioner.</li>
        </ul>
        <p>Information: Alla serieaffischer hämtas via TMDB:s API.</p>
        <p>**Information:** AI användes som stöd vid lösningen för att skydda TMDB-token från att bli synlig vid
            publicering. Därför används Express och en separat serverfil (`server.js`) för att hantera anropen till TMDB
            på serversidan och vidarebefordra anrop till serie-API:et från tidigare moment.</p>
    </article>
</template>

<script setup>
</script>

<style scoped>
article {
    width: 70%;
    margin: 1em auto 5em auto;
    background-color: #490704;
    padding: 2px;
    border-radius: 15px;
    line-height: 1.5;
}

article h3 {
    text-align: center;
    margin: 1em 0 2em 0;
}

article p {
    margin-left: 1%;
    width: 60%;
}

article ul {
    width: 60%;
}

article ul li {
    margin-bottom: 3px;
}

@media (max-width: 1250px) {
    article {
        width: 80%;
    }

    article p,
    article ul {
        width: 70%;
    }
}

@media (max-width: 850px) {
    article {
        width: 90%;
    }

    article p,
    article ul {
        width: 85%;
    }
}

@media (max-width: 500px) {
    article {
        font-size: 14px;
    }

    article p,
    article ul {
        width: 95%;
    }
}
</style>