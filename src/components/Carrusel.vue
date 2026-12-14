<script setup>
// Recibe el array de diapositivas desde App.vue
defineProps({
  slides: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <!-- Sección de inicio con el carrusel de Bootstrap -->
  <section id="inicio">
    <div id="carruselCafeteria" class="carousel slide" data-bs-ride="carousel">
      <!-- Indicadores inferiores -->
      <div class="carousel-indicators">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          data-bs-target="#carruselCafeteria"
          :data-bs-slide-to="index"
          :class="{ active: index === 0 }"
          :aria-label="`Diapositiva ${index + 1}`"
        ></button>
      </div>

      <!-- Diapositivas generadas con v-for -->
      <div class="carousel-inner">
        <div
          v-for="(slide, index) in slides"
          :key="slide.id"
          class="carousel-item"
          :class="{ active: index === 0 }"
        >
          <img
            :src="slide.imagen"
            :alt="slide.titulo"
            class="d-block w-100 object-fit-cover"
            style="height: 400px"
          />
          <div class="bg-dark text-white text-center pt-3 pb-5 px-3">
            <h5 class="mb-1">{{ slide.titulo }}</h5>
            <p class="mb-0 small text-white-50">{{ slide.subtitulo }}</p>
          </div>
        </div>
      </div>

      <!-- Controles de anterior y siguiente -->
      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#carruselCafeteria"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Anterior</span>
      </button>

      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#carruselCafeteria"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Siguiente</span>
      </button>
    </div>
  </section>
</template>
