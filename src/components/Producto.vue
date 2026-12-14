<script setup>
import { computed } from 'vue'

// Recibe el objeto producto desde Carta.vue
const props = defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

// Formatea el precio numérico a euros con el formato español (ej. 2,80 €)
const precioFormateado = computed(() =>
  new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(props.producto.precio),
)
</script>

<template>
  <!-- Tarjeta de Bootstrap con altura completa -->
  <div class="card h-100 shadow-sm">
    <!-- Muestra la imagen del producto arriba -->
    <img
      :src="producto.imagen"
      :alt="producto.nombre"
      class="card-img-top object-fit-cover"
      style="height: 200px"
    />

    <div class="card-body d-flex flex-column">
      <!-- Muestra las etiquetas Nuevo y Vegano solo si son verdaderas -->
      <div v-if="producto.nuevo || producto.vegano" class="d-flex gap-2 mb-2">
        <span v-if="producto.nuevo" class="badge text-bg-warning">Nuevo</span>
        <span v-if="producto.vegano" class="badge text-bg-success">Vegano</span>
      </div>

      <h3 class="card-title h5">{{ producto.nombre }}</h3>
      <p class="card-text text-muted small flex-grow-1">
        {{ producto.descripcion }}
      </p>

      <!-- Muestra el precio formateado en euros -->
      <p class="fw-bold mb-0">{{ precioFormateado }}</p>
    </div>
  </div>
</template>
