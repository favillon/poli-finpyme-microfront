/*
Entrada standalone del microfrontend de cuenta (inicio, perfil, documentos).
*/

import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import { persistenciaDemo } from '@shared/stores/persistencia'
import '@shared/styles/style.css'
import Vista from './views/InicioView.vue'

const pinia = createPinia()
pinia.use(persistenciaDemo)

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/:pathMatch(.*)*', name: 'vista', component: Vista }]
})

createApp({ render: () => h(RouterView) }).use(pinia).use(router).mount('#app')
