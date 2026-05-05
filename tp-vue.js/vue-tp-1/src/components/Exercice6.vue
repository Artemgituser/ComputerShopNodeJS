<script setup>
import { ref } from "vue";
import FormulaireAjout from "./FormulaireAjout.vue";
const items = ref([]);
const handleClick = (data) => {
  console.log("Reçu :", data);
  items.value.push(data);
};
</script>
<template>
  <div class="card m-2">
    <div class="card-body row">
      <h4>Exercice 6 - formulaire d'ajout</h4>
      <FormulaireAjout @ajouter-produit="handleClick" />
      <ul>
        <li v-for="(item, index) in items" :key="index">
          {{ item.nom }} - {{ item.prix }} €
        </li>
      </ul>
    </div>
  </div>
</template>
