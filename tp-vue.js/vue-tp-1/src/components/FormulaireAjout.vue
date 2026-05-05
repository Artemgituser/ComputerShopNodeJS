<script setup>
import { ref } from "vue";

const nom = ref("");
const prix = ref("");

const emit = defineEmits(["ajouter-produit"]);

const handleClick = () => {
  emit("ajouter-produit", {
    nom: nom.value,
    prix: prix.value,
  });

  nom.value = "";
  prix.value = "";
};
</script>
<template>
  <div class="container row">
    <div class="col-8">
      <input
        v-model="nom"
        type="text"
        class="form-control"
        placeholder="Produit"
      />
    </div>
    <div class="col-2">
      <input
        v-model="prix"
        type="numeric"
        class="form-control"
        placeholder="Prix"
      />
    </div>
    <button @click="handleClick" class="btn btn-success col-2">Ajouter</button>
  </div>
</template>
