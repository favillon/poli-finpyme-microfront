<template>
  <div class="layout">
    <AppSidebar />

    <div class="layout__principal">
      <TopbarCuenta />

      <main class="layout__contenido">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import TopbarCuenta from '@/components/TopbarCuenta.vue'
import { useInactividad } from '@shared/composables/useInactividad'
import { bus } from '@shared/bus.js'
import { useCuentaStore } from '@shared/stores/cuenta'

useInactividad()

// El Shell escucha los eventos de dominio y actualiza el estado global.
// Así el microfrontend de pagos no necesita importar el store de cuenta.
const cuentaStore = useCuentaStore()
let desuscribir = null

onMounted(() => {
  desuscribir = bus.on('finpyme:pago-realizado', (detalle) => {
    cuentaStore.notificar(detalle.titulo, detalle.texto)
  })
})

onUnmounted(() => {
  if (desuscribir) desuscribir()
})
</script>
