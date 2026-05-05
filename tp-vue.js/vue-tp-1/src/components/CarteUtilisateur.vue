<script setup>
defineProps({
  nom: String,
  email: String,
  actif: Boolean,
});
</script>

<template>
  <div class="card m-1" style="width: 18rem">
    <div class="card-body">
      <h5 class="card-title">{{ nom }}</h5>
      <h6 class="card-subtitle mb-2 text-body-secondary">{{ email }}</h6>
      <p v-if="actif" class="card-text btn btn-success">Actif</p>
      <p v-else class="card-text btn btn-danger">Inactif</p>
    </div>
  </div>
</template>
