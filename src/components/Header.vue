<!-- Header-komponent -->
<template>
    <header>
        <div class="container">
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
            <h1 class="henny-penny">Serie-dagboken</h1>
        </div>
    </header>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
header {
    background-color: #220606;
    padding: 0;
}

h1 {
    font-size: 50px;
    text-align: center;
    padding: 2% 2% 3% 2%;
    margin-bottom: 0;
}

nav ul {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
}

nav ul li {
    width: 33.3333%;
    text-align: center;
}

nav ul li a {
    display: block;
    width: 100%;
    padding: 15px;
    text-decoration: none;
    color: #ffffff;
    font-size: 17px;
    font-weight: 600;
}

nav ul li a:hover {
    background-color: #d42a69;
}

nav ul li a.router-link-active {

    text-decoration: underline;
}

@media (max-width: 700px) {
    h1 {
        font-size: 42px;
    }
}

@media (max-width: 500px) {

    nav ul li a {
        font-size: 15px;
    }

    h1 {
        font-size: 38px;
    }
}

@media (max-width: 400px) {

    nav ul li a {
        font-size: 14px;
    }
}
</style>