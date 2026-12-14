<script setup>
// Importa los datos y todos los componentes de la cafetería
import { slides, productos, horario } from './data/cafeteriaData'
import NavBar from './components/NavBar.vue'
import Carrusel from './components/Carrusel.vue'
import Carta from './components/Carta.vue'
import Horario from './components/Horario.vue'
import PieDePagina from './components/PieDePagina.vue'
</script>

<template>
  <NavBar />
  <main>
    <!-- Pasa los datos a cada sección mediante props -->
    <Carrusel :slides="slides" />
    <Carta :productos="productos" />
    <Horario :horario="horario" />
  </main>
  <PieDePagina />
</template>
