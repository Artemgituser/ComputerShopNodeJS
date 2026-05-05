// src/components/Exercice1.vue
<script setup>
import { ref } from "vue";
const count = ref(0);

const minus = () => {
  if (count === 0) {
    count.value = 0;
  } else {
    count.value--;
  }
};
const plus = () => count.value++;
</script>

<template>
  <div class="card m-2">
    <div class="card-body">
      <h4>Exercice 1 - compteur reactif</h4>
      <p>Compteur : {{ count }}</p>
      <button class="btn btn-dark m-2" @click="minus">-</button>
      <button class="btn btn-dark m-2" @click="plus">+</button>
    </div>
  </div>
</template>
