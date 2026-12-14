<script setup>
// Calcula el año actual con JavaScript
const anioActual = new Date().getFullYear()
</script>

<template>
  <!-- Pie de página con el año actual y enlaces a redes -->
  <footer class="bg-dark text-white py-4">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
      <p class="mb-0 small">© {{ anioActual }} Café Alba</p>

      <div class="d-flex gap-3">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          class="text-white"
          aria-label="Instagram"
        >
          <i class="bi bi-instagram"></i>
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          class="text-white"
          aria-label="Facebook"
        >
          <i class="bi bi-facebook"></i>
        </a>
        <a
          href="mailto:hola@cafealba.es"
          class="text-white"
          aria-label="Correo electrónico"
        >
          <i class="bi bi-envelope"></i>
        </a>
      </div>
    </div>
  </footer>
</template>
