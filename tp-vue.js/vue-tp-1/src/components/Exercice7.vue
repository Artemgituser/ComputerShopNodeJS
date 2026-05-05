<script setup>
import { ref } from "vue";
import { onMounted, onUnmounted, onUpdated } from "vue";

const message = ref("En cours de chargement"); // données affichées
const messageEl = ref(null); // élément DOM
const users = ref([]);

async function appeleAPI() {
  try {
    await new Promise((accept) => {
      setTimeout(() => {
        accept();
      }, 5000);
    });
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5",
    );
    const data = await response.json();
    message.value = "";
    return { error: 200, data };
  } catch (error) {
    message.value = "Une erreur est survenue";
    return { error: 400, message: "Une erreur est survenue" };
  }
}

onMounted(async () => {
  console.log("Composant monté");

  // focus sur le DOM
  if (messageEl.value) {
    messageEl.value.focus();
  }

  // appel API
  const result = await appeleAPI();

  if (result.error === 200) {
    users.value = result.data;
    console.log();
  } else {
    users.value = [];
  }
  console.log(message.value);
});

onUnmounted(() => {
  message.value = "";
  console.log("Composant détruit");
});
</script>
<template>
  <div class="card m-2">
    <div class="card-body row">
      <h4 class="color-success">Exercice 7 - Appel API et lifecycle</h4>
      <div v-if="message" class="alert alert-info">{{ message }}</div>
      <ul>
        <li v-for="item in users" :key="item.id">
          {{ item.title }}
        </li>
      </ul>
    </div>
  </div>
</template>
