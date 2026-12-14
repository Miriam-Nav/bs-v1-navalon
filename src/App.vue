<script setup>
// Importa las diapositivas y los componentes principales
import { slides } from './data/cafeteriaData'
import NavBar from './components/NavBar.vue'
import Carrusel from './components/Carrusel.vue'
</script>

<template>
  <NavBar />
  <main>
    <!-- Pasa el array de diapositivas al carrusel por props -->
    <Carrusel :slides="slides" />
  </main>
</template>
