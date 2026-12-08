<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="grosor"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, i) in trazos" :key="i" :d="d" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { TRAZOS } from './iconos'

const props = defineProps({
  nombre: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
  grosor: { type: [Number, String], default: 1.7 }
})

const trazos = computed(() => TRAZOS[props.nombre] ?? TRAZOS.info)
</script>
