<script setup>
// Importa los datos y los componentes de la página
import { slides, productos } from './data/cafeteriaData'
import NavBar from './components/NavBar.vue'
import Carrusel from './components/Carrusel.vue'
import Carta from './components/Carta.vue'
</script>

<template>
  <NavBar />
  <main>
    <!-- Pasa las diapositivas al carrusel y los productos a la carta por props -->
    <Carrusel :slides="slides" />
    <Carta :productos="productos" />
  </main>
</template>
