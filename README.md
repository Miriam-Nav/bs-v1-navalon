# BS-V1 — Web de una cafetería (Café Alba)

Proyecto de la actividad **BS-V1** (*Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*). Consiste en la página principal de una cafetería de barrio desarrollada con **Vue.js 3**, **Vite** y **Bootstrap 5**, sin CSS propio y con diseño responsive.

## Instalación y ejecución

Requisitos previos: tener instalado Node.js (versión LTS) y npm.

```bash
# 1. Clonar el repositorio y entrar en la carpeta del proyecto
git clone https://github.com/Miriam-Nav/bs-v1-navalon.git
cd bs-v1-navalon

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Estructura de componentes

Los datos estáticos (`slides`, `productos` y `horario`) se guardan en `src/data/cafeteriaData.js`. El componente principal `src/App.vue` los importa y los reparte a los componentes hijos mediante **props**. Todos los componentes son SFC de Vue con `<script setup>`:

- **`NavBar`** (`src/components/NavBar.vue`): barra de navegación fija (`sticky-top`) con logo, icono de Bootstrap Icons, menú hamburguesa colapsable en móvil y enlaces a las secciones (`#inicio`, `#carta`, `#horario`, `#contacto`).
- **`Carrusel`** (`src/components/Carrusel.vue`): carrusel de Bootstrap con 3 diapositivas generadas con `v-for` y `:key` a partir de la prop `slides`, con indicadores inferiores y controles anterior/siguiente.
- **`Carta`** (`src/components/Carta.vue`): recibe `productos` por props, permite filtrar por categoría mediante pestañas `nav-tabs` con `ref` y `computed`, y renderiza cada producto con `v-for` dentro de una rejilla responsive (`col-12 col-md-6 col-lg-4 col-xl-3`).
- **`Producto`** (`src/components/Producto.vue`): tarjeta `.card` de Bootstrap que recibe un objeto `producto` por props, muestra imagen, nombre, descripción, precio en euros y badges de `Nuevo` y `Vegano` controlados con `v-if`.
- **`Horario`** (`src/components/Horario.vue`): muestra la tabla semanal de horarios (`table table-striped` dentro de `table-responsive`) generada con `v-for` desde la prop `horario`, junto con la sección de contacto (dirección, teléfono, correo) y un mapa incrustado de OpenStreetMap en `ratio ratio-16x9`.
- **`PieDePagina`** (`src/components/PieDePagina.vue`): pie de página semántico (`<footer>`) con enlaces a redes sociales con `aria-label` y el año actual calculado con `new Date().getFullYear()`.

## Ampliaciones implementadas

- **Pestañas por categoría (`nav-tabs`)**: filtrado dinámico de la carta en *Todas*, *Bebidas*, *Dulces* y *Salados* usando `ref` y `computed`.
- **Precios formateados en euros**: formateo automático en `Producto.vue` mediante `Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })`.

## Origen de recursos y referencias

- **Imágenes**: fotografías libres de derechos obtenidas de [Unsplash](https://unsplash.com).
- **Mapa**: mapa embebido de [OpenStreetMap](https://www.openstreetmap.org).
- **Documentación oficial**: [Vue.js](https://vuejs.org/guide), [Bootstrap 5](https://getbootstrap.com/docs) y [Bootstrap Icons](https://icons.getbootstrap.com).
- **Apoyo de IA**: se ha utilizado asistencia de IA para resolver dudas de Vue y Bootstrap, organizar los componentes y revisar la accesibilidad básica.
