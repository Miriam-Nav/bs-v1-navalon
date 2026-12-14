<script setup>
// Barra de navegación fija con enlaces a las secciones
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container">
      <!-- Muestra el icono y el nombre de la cafetería -->
      <a class="navbar-brand" href="#inicio">
        <i class="bi bi-cup-hot-fill me-2"></i>Café Alba
      </a>

      <!-- Muestra el botón hamburguesa en móvil -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menuNav"
        aria-controls="menuNav"
        aria-expanded="false"
        aria-label="Abrir menú"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Lista de enlaces a las secciones -->
      <div class="collapse navbar-collapse" id="menuNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" href="#inicio">Inicio</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#carta">Carta</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#horario">Horario</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#contacto">Contacto</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
