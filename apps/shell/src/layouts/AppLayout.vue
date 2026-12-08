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
import { useSolicitudStore } from '@shared/stores/solicitud'

useInactividad()

// El Shell escucha los eventos de dominio y actualiza el estado global.
// Así los microfrontends no necesitan importar la implementación de otro.
const cuentaStore = useCuentaStore()
const solicitudStore = useSolicitudStore()

let desuscribirPago = null
let desuscribirSesion = null

onMounted(() => {
  desuscribirPago = bus.on('finpyme:pago-realizado', (detalle) => {
    cuentaStore.notificar(detalle.titulo, detalle.texto)
  })

  // Al cerrar sesión (manual o por inactividad) se limpia el borrador
  // del wizard de solicitud que vive en el dominio de solicitudes.
  desuscribirSesion = bus.on('finpyme:sesion-cerrada', () => {
    solicitudStore.$reset()
  })
})

onUnmounted(() => {
  if (desuscribirPago) desuscribirPago()
  if (desuscribirSesion) desuscribirSesion()
})
</script>
