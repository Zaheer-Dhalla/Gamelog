import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'   // or Lara, Nora, Material
import 'primeicons/primeicons.css'
import './assets/main.css'

const app = createApp(App)

app.use(PrimeVue, {
    theme: {
        preset: Aura    // swap for Lara, Nora, or Material
    }
})

app.mount('#app')