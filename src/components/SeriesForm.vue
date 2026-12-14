<!-- Komponent för serie-formulär -->
<template>
    <div class="form-div">
        <h3>Lägg till en serie:</h3>
        <p>Att tänka på när du lägger till en serie:</p>
        <ul>
            <li>Seriens titel måste skrivas korrekt om du vill att seriens poster ska bli korrekt, annars kommer serien
                tilldelas en standardposter.</li>
            <li>Utelämna betyg om du inte sett serien.</li>
        </ul>
        <p class="form-error" v-if="error">{{ error }}</p>
        <p class="form-success">{{ success }}</p>
        <form @submit.prevent="addSeries">
            <label for="title">Serietitel: </label>
            <input type="text" name="title" id="title" placeholder="Serietitel.." required v-model="title">
            <br>

            <input type="checkbox" id="haveSeen" v-model="haveSeen">
            <label for="haveSeen">Jag har sett serien</label>

            <div class="checkbox-div">
                <p>Vilket betyg vill du ge serien?</p>

                <input type="radio" id="one" name="rating" value="1" v-model.number="rating">
                <label for="one">1 - inte så bra &#128533;</label>
                <br>
                <input type="radio" id="two" name="rating" value="2" v-model.number="rating">
                <label for="two">2 - helt okej &#128528;</label>
                <br>
                <input type="radio" id="three" name="rating" value="3" v-model.number="rating">
                <label for="three">3 - superbra &#128525;</label>
            </div>

            <label for="comment">Kommentar: </label>
            <textarea id="comment" placeholder="En kommentar.." required v-model="comment"></textarea>
            <br>

            <button type="submit">Lägg till serie</button>
        </form>
    </div>
</template>

<script setup>
//Importer
import { ref } from 'vue';

//Variabler för inputfält
const title = ref("");
const haveSeen = ref(false);
const rating = ref(0);
const comment = ref("");

//Variabler för meddelanden
const success = ref("");
const error = ref("");

const emits = defineEmits(["refreshSeries"]);

//Funktion för att addera serier
const addSeries = async () => {

    success.value = "";

    if (title.value.length < 1) {
        error.value = "Du måste ange titel";
        return;
    }

    if (comment.value.length < 1) {
        error.value = "Du måste ange en kommentar";
        return;
    }

    if (haveSeen.value && rating.value === 0) {
        error.value = "Ange ett betyg på serien.";
        return;
    }

    error.value = "";

    //Struktur för serie i API
    const data = {
        title: title.value,
        comment: comment.value,
        rating: haveSeen.value ? rating.value : 0,
        haveSeen: haveSeen.value
    }

    try {

        const response = await fetch("/api/series", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Kunde inte lägga till serien");
        }

        error.value = "";
        success.value = "Serien tillagd!";

        title.value = "";
        haveSeen.value = false;
        rating.value = 0;
        comment.value = "";

        emits("refreshSeries");

    } catch (err) {
        console.error("Fel:", err)
        error.value = "Kunde inte lägga till serien. Försök igen.";
    }

}

</script>

<style scoped>
.form-div {
    width: 80%;
    margin: 5em auto 4em auto;
    padding: 1%;
    border: 1px solid white;
    border-radius: 10px;
}

.form-div h3 {
    text-align: center;
    margin-bottom: 3em;
}

.form-div ul {
    width: 60%;
    line-height: 1.5;
    margin-bottom: 2em;
}

.form-error {
    color: red;
    font-weight: 600
}

.form-success {
    color: green;
    font-weight: 600
}

form {
    width: 95%;
    padding: 2%;
    background-color: #350a0a;
}

label[for="title"],
label[for="comment"] {
    display: block;
    margin-bottom: 5px;
}

input[type="text"] {
    width: 100%;
    max-width: 600px;
    box-sizing: border-box;
    margin-bottom: 2em;
    padding: 5px;
}

.checkbox-div {
    margin: 2em 0;
}

textarea {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    width: 100%;
    max-width: 600px;
    box-sizing: border-box;
    margin-bottom: 2em;
    padding: 5px;
}

form button {
    margin-top: auto;
    padding: 8px 12px;
    background-color: white;
    border: 1px solid white;
    color: #360909;
    border-radius: 5px;
    font-weight: 600;
}

form button:hover {
    background-color: rgb(240, 134, 134);
}

@media (max-width: 1050px) {
    .form-div {
        width: 90%;
    }

    .form-div ul {
        width: 75%;
    }
}

@media (max-width: 800px) {
    form {
        width: 98%;
        justify-self: center;
    }
}

@media (max-width: 600px) {

    label[for="title"],
    label[for="comment"],
    input[type="text"],
    .checkbox-div,
    textarea,
    form button,
    .form-div ul,
    .form-div p {
        font-size: 14px;
    }

    form button {
        width: 35%;
    }

    .form-div ul {
        width: 85%;
    }
}

@media (max-width: 500px) {

    form button {
        width: 50%;
    }

    .form-div ul {
        width: 95%;
    }
}
</style>