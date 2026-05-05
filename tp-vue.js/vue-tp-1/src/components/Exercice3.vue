<script setup>
import { ref, computed } from "vue";

const produits = ref([
  { id: 1, nom: "Stylo", prix: 1.5 },
  { id: 2, nom: "Cahier", prix: 4 },
  { id: 3, nom: "Règle", prix: 2.5 },
]);

const priceHT = computed(() => {
  return produits.value
    .map((item) => item.prix)
    .reduce((acc, val) => acc + val)
    .toFixed(2);
});
const priceTTC = computed(() => {
  return (priceHT.value * 1.2).toFixed(2);
});
</script>

<template>
  <div class="card m-2">
    <div class="card-body">
      <h4>Exercice 3 - computed() panier simplifier</h4>

      <div>
        <p v-for="item of produits">{{ item.nom }} - {{ item.prix }}</p>
      </div>

      <p>
        Total HT: <b>{{ priceHT }}</b>
      </p>
      <p>
        Total TTC: <b>{{ priceTTC }}</b>
      </p>
    </div>
  </div>
</template>
