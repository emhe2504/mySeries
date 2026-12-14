<!-- Vyn som visas på startsidan -->
<template>
    <img class="banner" src="/images/serie-dagboken-banner.jpg" alt="Mysigt hemmabiorum med en serie på tv">
    <h2>Välkommen till Serie-Dagboken!</h2>

    <article>
        <h3>Till serieälskaren..</h3>
        <p>Är du också en plöjare av serier? Då har du kommit rätt. Serie-dagboken ger dig som användare möjligheten att
            registrera serier du har sett eller önskar att se. Du får ge serierna du sett ett betyg och varje serie får
            en tilldelad bild. Hur härligt? Alla serier samlade, perfekt!</p>
        <p>Har inte något av följande scenarier hänt dig?</p>
        <ul>
            <li>Uttråkad, vad ska jag hitta på..?</li>
            <li>En kompis säger: Jag har redan sett alla mina planerade serier, har du några tips?</li>
        </ul>
        <p>Ge dem länken till din serie-dagbok!</p>
    </article>
    <article>
        <h3>Hur fungerar det?</h3>
        <p>I praktiken är det väldigt lätt.</p>
        <p>Vad kan du göra med en serie hos Serie-dagboken?</p>
        <ul>
            <li>Ange titel.</li>
            <li>Ange betyg 1-3 beroende på vad du tyckte om serien. (Du kan ange 0 om du inte sett serien än).</li>
            <li>Ange en kommentar om serien, vad du tyckte eller varför du önskar se en serie.</li>
            <li>Ange om du sett serien eller inte.</li>
            <li>Ta bort en serie helt från din dagbok (om du skulle vilja).</li>
        </ul>
        <p>När du registrerar en serie kommer den automatiskt få en bild.</p>
        <p>Serie-dagboken är alltså en plats där serieälskare kan samlas kring serieintresset.</p>
    </article>
    <img class="television-img" src="/images/televisions.jpg" alt="Många uppradade gamla tv-apparater">
</template>

<script setup>
</script>

<style scoped>
.banner {
    width: 100%;
    height: auto;
    display: block;
}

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
    width: 56%;
}

article ul {
    width: 56%;
}

.television-img {
    width: 80%;
    height: auto;
    display: block;
    margin: 6% auto 1% auto;
    border-radius: 15px;
}

@media (max-width: 1200px) {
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

    .television-img {
        width: 90%;
    }
}
</style>