import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { persistenciaDemo } from '@shared/stores/persistencia'
import '@shared/styles/style.css'

const pinia = createPinia()
pinia.use(persistenciaDemo)

createApp(App).use(pinia).use(router).mount('#app')
