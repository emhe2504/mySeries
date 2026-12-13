<template>
    <img class="banner" src="/images/serie-dagboken-banner.jpg" alt="Mysigt hemmabiorum med en serie på tv">
    <h2>Välkommen till Serie-Dagboken!</h2>

    <article>
        <h3>Till serieälskaren..</h3>
        <p>Är du också en plöjare av serier? Då har du kommit rätt. Serie-dagboken ger dig som användare möjlighet att
            registrera serier du har sett eller önskar att se. Du får ge filmer du sett ett betyg och varje film får en
            egen bild. Hur härligt? Alla serier samlade, perfekt!</p>
        <p>Har inte något av följande scenarier hänt dig?</p>
        <ul>
            <li>Uttråkad, vad ska jag hitta på..?</li>
            <li>En kompis säger: Jag har redan sett alla mina planerade serier, har du några tips?</li>
        </ul>
        <p>Ge dem länken till din serie-dagbok!</p>
    </article>
    <article>
        <h3>Något</h3>
        <p>Något</p>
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

.television-img {
    width: 80%;
    height: auto;
    display: block;
    margin: 6% auto 1% auto;
    border-radius: 15px;
}
</style>