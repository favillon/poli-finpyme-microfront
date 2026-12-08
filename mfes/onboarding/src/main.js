/*
Entrada standalone del microfrontend de onboarding.
Se usa con `pnpm dev` dentro de mfes/onboarding; cuando el Shell lo consume
por Module Federation solo se importa el módulo expuesto (RegistroView).
*/

import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import { persistenciaDemo } from '@shared/stores/persistencia'
import '@shared/styles/style.css'
import Vista from './views/RegistroView.vue'

const pinia = createPinia()
pinia.use(persistenciaDemo)

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/:pathMatch(.*)*', name: 'vista', component: Vista }]
})

createApp({ render: () => h(RouterView) }).use(pinia).use(router).mount('#app')
