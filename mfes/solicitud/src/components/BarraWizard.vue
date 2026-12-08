<template>
  <footer class="barra-acciones">
    <RouterLink :to="anterior" class="btn btn--fantasma">
      <Icono nombre="flecha-izq" :size="13" />
      {{ textoAnterior }}
    </RouterLink>

    <span class="barra-acciones__siguiente">{{ ayuda }}</span>

    <button
      class="btn btn--primario"
      type="button"
      :disabled="deshabilitado || cargando"
      @click="emit('avanzar')"
    >
      {{ textoSiguiente }}
      <Icono nombre="flecha" :size="14" />
    </button>
  </footer>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'

defineProps({
  anterior: { type: String, required: true },
  textoAnterior: { type: String, default: 'Volver' },
  ayuda: { type: String, default: '' },
  textoSiguiente: { type: String, required: true },
  deshabilitado: { type: Boolean, default: false },
  cargando: { type: Boolean, default: false }
})

const emit = defineEmits(['avanzar'])
</script>
