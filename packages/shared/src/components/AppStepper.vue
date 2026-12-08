<template>
  <div class="stepper-barra">
    <ol class="contenedor stepper" aria-label="Pasos del registro">
      <li
        v-for="(etiqueta, i) in PASOS"
        :key="etiqueta"
        class="stepper__item"
        :class="{
          'stepper__item--activo': i + 1 === paso,
          'stepper__item--hecho': i + 1 < paso
        }"
        :aria-current="i + 1 === paso ? 'step' : undefined"
      >
        <span class="stepper__num">
          <Icono v-if="i + 1 < paso" nombre="check" :size="12" :grosor="2.6" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span class="stepper__label">{{ etiqueta }}</span>
        <span
          v-if="i < PASOS.length - 1"
          class="stepper__linea"
          aria-hidden="true"
        ></span>
      </li>
    </ol>
  </div>
</template>

<script setup>
import Icono from './Icono.vue'

defineProps({
  paso: { type: Number, default: 1 }
})

const PASOS = [
  'Representante',
  'Empresa & NIT',
  'Dec. 957 (Tamaño)',
  'RUT & Docs',
  'Revisión Final'
]
</script>
