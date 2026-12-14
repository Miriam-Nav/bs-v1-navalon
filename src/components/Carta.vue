<script setup>
import { computed, ref } from 'vue'
import Producto from './Producto.vue'

// Recibe el array de productos desde App.vue
const props = defineProps({
  productos: {
    type: Array,
    required: true,
  },
})

// Define las categorías disponibles y guarda la pestaña activa
const categorias = ['Todas', 'Bebidas', 'Dulces', 'Salados']
const categoriaActiva = ref('Todas')

// Filtra los productos según la categoría seleccionada
const productosFiltrados = computed(() => {
  if (categoriaActiva.value === 'Todas') {
    return props.productos
  }
  return props.productos.filter((producto) => producto.categoria === categoriaActiva.value)
})
</script>

<template>
  <!-- Sección de la carta con id="carta" para el enlace del menú -->
  <section id="carta" class="py-5">
    <div class="container">
      <h2 class="mb-4">Nuestra carta</h2>

      <!-- Muestra las pestañas de Bootstrap para filtrar por categoría -->
      <ul class="nav nav-tabs mb-4">
        <li v-for="categoria in categorias" :key="categoria" class="nav-item">
          <button
            type="button"
            class="nav-link"
            :class="{ active: categoriaActiva === categoria }"
            @click="categoriaActiva = categoria"
          >
            {{ categoria }}
          </button>
        </li>
      </ul>

      <!-- Rejilla responsive: 1 en móvil, 2 en tablet, 3 en escritorio y 4 en pantalla grande -->
      <div class="row g-4">
        <div
          v-for="producto in productosFiltrados"
          :key="producto.id"
          class="col-12 col-md-6 col-lg-4 col-xl-3"
        >
          <Producto :producto="producto" />
        </div>
      </div>
    </div>
  </section>
</template>
