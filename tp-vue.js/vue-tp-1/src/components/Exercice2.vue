<script setup>
import { ref } from "vue";

const name = ref("");
const lastname = ref("");
const message = ref("Bonjour, ");
const estVisible = ref(true);

// if (!name && lastname == "") {
//   estVisible.value = true;
// }

const reset = () => {
  name.value = "";
  lastname.value = "";
};
</script>

<template>
  <div class="card m-2">
    <div class="card-body">
      <h4>Exercice 2 - v-model et affichage dynamique</h4>
      <div class="input-group mb-3">
        <span class="input-group-text" id="inputGroup-sizing-default">Nom</span>
        <input v-model="lastname" type="text" class="form-control" />
      </div>
      <div class="input-group mb-3">
        <span class="input-group-text" id="inputGroup-sizing-default"
          >Prenom</span
        >
        <input v-model="name" type="text" class="form-control" />
      </div>
      <div v-show="estVisible">
        <p>{{ message }} {{ name }} {{ lastname }} !</p>
      </div>

      <button class="btn btn-dark m-2" @click="reset">Reinitialiser</button>
    </div>
  </div>
</template>
