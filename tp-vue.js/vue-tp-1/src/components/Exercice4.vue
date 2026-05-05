<script setup>
import { ref, computed } from "vue";

const produits = ref([
  { id: 1, nom: "Stylo", prix: 1.5 },
  { id: 2, nom: "Cahier", prix: 4 },
  { id: 3, nom: "Règle", prix: 2.5 },
]);

const searchQuery = ref("");

const priceHT = computed(() => {
  return filteredData.value
    .map((item) => item.prix)
    .reduce((acc, val) => acc + val)
    .toFixed(2);
});
const priceTTC = computed(() => {
  return (priceHT.value * 1.2).toFixed(2);
});

const filteredData = computed(() => {
  return produits.value.filter((item) =>
    item.nom.toLowerCase().includes(searchQuery.value),
  );
});
</script>

<template>
  <div class="card m-2">
    <div class="card-body">
      <h4>Exercice 4 - v-if, v-for et filtrage</h4>
      <form id="search">
        <div class="input-group flex-nowrap mb-2">
          <span class="input-group-text" id="addon-wrapping">Search</span>
          <input
            name="query"
            v-model="searchQuery"
            type="text"
            class="form-control"
            placeholder="valeur"
          />
        </div>
      </form>
      <ul v-if="produits">
        <li v-for="item in filteredData">{{ item.nom }} - {{ item.prix }}</li>
      </ul>

      <p v-if="filteredData.value == []">Aucun résultat</p>
      <p>
        Total HT: <b>{{ priceHT }}</b>
      </p>
      <p>
        Total TTC: <b>{{ priceTTC }}</b>
      </p>
    </div>
  </div>
</template>
