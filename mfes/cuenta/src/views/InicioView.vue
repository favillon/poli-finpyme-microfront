<template>
  <div class="inicio">
    <EncabezadoEmpresa />

    <div
      v-if="cuentaStore.mensaje"
      class="aviso aviso--accion"
      role="status"
    >
      <span>{{ cuentaStore.mensaje }}</span>
      <button
        class="aviso__cerrar"
        type="button"
        aria-label="Cerrar aviso"
        @click="cuentaStore.eliminarMensaje()"
      >
        ×
      </button>
    </div>

    <div v-if="cuentaStore.error" class="error" role="alert">
      {{ cuentaStore.error }}
    </div>

    <TarjetasResumen />

    <SolicitudTramite />

    <div class="grid-inferior">
      <ModuloContable />
      <CanalesPago />
    </div>
  </div>
</template>

<script setup>
import EncabezadoEmpresa from '@/components/EncabezadoEmpresa.vue'
import TarjetasResumen from '@/components/TarjetasResumen.vue'
import SolicitudTramite from '@/components/SolicitudTramite.vue'
import ModuloContable from '@/components/ModuloContable.vue'
import CanalesPago from '@/components/CanalesPago.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()
</script>
