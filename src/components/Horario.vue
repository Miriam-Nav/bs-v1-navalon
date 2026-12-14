<script setup>
// Recibe el array del horario semanal desde App.vue
defineProps({
  horario: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <!-- Sección de horario y contacto en dos columnas responsive -->
  <section id="horario" class="py-5 bg-light border-top">
    <div class="container">
      <div class="row g-5">
        <!-- Columna izquierda: tabla de horarios -->
        <div class="col-12 col-lg-6">
          <h2 class="mb-4">Horario</h2>

          <div class="table-responsive">
            <table class="table table-striped">
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">Horario</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in horario" :key="item.id">
                  <td>{{ item.dia }}</td>
                  <td>{{ item.horas }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Columna derecha: datos de contacto y mapa -->
        <div id="contacto" class="col-12 col-lg-6">
          <h2 class="mb-4">Contacto y ubicación</h2>

          <ul class="list-unstyled mb-4">
            <li class="mb-2">
              <i class="bi bi-geo-alt-fill me-2"></i>
              Calle del Molino, 18, 46001 Valencia
            </li>
            <li class="mb-2">
              <i class="bi bi-telephone-fill me-2"></i>
              +34 960 123 456
            </li>
            <li>
              <i class="bi bi-envelope-fill me-2"></i>
              hola@cafealba.es
            </li>
          </ul>

          <!-- Incrusta el mapa de OpenStreetMap de forma responsive -->
          <div class="ratio ratio-16x9 border">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.3820%2C39.4660%2C-0.3710%2C39.4730&layer=mapnik&marker=39.4699%2C-0.3763"
              title="Mapa de ubicación de Café Alba"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
