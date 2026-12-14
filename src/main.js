import { createApp } from 'vue'

// Carga Bootstrap y los iconos
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

import App from './App.vue'

// Monta la aplicación de Vue dentro del <div id="app"> de index.html
createApp(App).mount('#app')
