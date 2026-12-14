<!-- Footer-komponent -->
<template>
    <footer>
        <h3>Serie-dagboken</h3>
        <nav>
            <ul>
                <li>
                    <RouterLink to="/">Startsida</RouterLink>
                </li>
                <li>
                    <RouterLink to="/series">Serier</RouterLink>
                </li>
                <li>
                    <RouterLink to="/info">Information</RouterLink>
                </li>
            </ul>
        </nav>
        <div class="footer-div">
            <p>&#169; Serie-dagboken, 2026</p>
            <p>Bilder: AI, TMDB och Pexels</p>
            <p>Skapad av: Emma Heikkinen</p>
        </div>
    </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
footer {
    background-color: #220606;
    padding: 1%;
    margin-top: 8em;
}

footer h3 {
    text-align: center;
}

nav ul {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 75%;
    margin: 0 auto;
    padding: 3% 2% 5% 2%;
    list-style: none;
    border-bottom: 1px solid #ffffff;
}

nav ul li {
    text-align: center;
}

nav ul li a {
    display: block;
    text-decoration: none;
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    padding: 10px 20px;
}

nav ul li a:hover {
    color: #d42a69;
    text-decoration: underline;
}

.footer-div {
    line-height: 1;
    text-align: center;
    padding: 2%;
}

@media (max-width: 700px) {
    .footer-div {
        font-size: 12px;
    }
}

@media (max-width: 600px) {
    footer h3 {
        font-size: 18px;
    }

    nav ul {
        width: 100%;
        box-sizing: border-box;
        justify-content: center;
        gap: 5px;
        padding: 3% 0 5% 0;
    }

    nav ul li a {
        padding: 10px 12px;
    }
}
</style>