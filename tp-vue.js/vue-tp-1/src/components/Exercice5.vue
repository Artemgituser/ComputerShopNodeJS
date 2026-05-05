<script setup>
import { ref, computed } from "vue";
import CarteUtilisateur from "./CarteUtilisateur.vue";
</script>

<template>
  <div class="card m-2">
    <div class="card-body row">
      <h4>Exercice 5 - Composants et props</h4>

      <CarteUtilisateur nom="Alice" email="alice@example.com" :actif="true" />
      <CarteUtilisateur nom="Bob" email="bob@example.com" :actif="false" />
      <CarteUtilisateur
        nom="Charlie"
        email="charlie@example.com"
        :actif="true"
      />
    </div>
  </div>
</template>

<!-- Créer un composant CarteUtilisateur.vue qui reçoit trois props : nom (String), email (String) et actif (Boolean).
  Afficher ces infos dans une carte. Si actif est true, afficher un badge vert "Actif", sinon un badge rouge "Inactif".

Dans App.vue, afficher trois cartes avec des données différentes. -->
