<template>
  <div class="campo" :class="{ 'campo--error': !!error }">
    <div class="campo__cabecera">
      <label class="campo__label" :for="id">{{ label }}</label>
      <slot name="cabecera" />
      <span v-if="requerido" class="campo__requerido">
        Requerido <em aria-hidden="true">*</em>
      </span>
    </div>

    <p v-if="ayuda" class="campo__ayuda">{{ ayuda }}</p>

    <div class="campo__control">
      <Icono v-if="icono" class="campo__icono" :nombre="icono" :size="16" />
      <slot />
    </div>

    <p v-if="error" class="campo__error" role="alert">
      <Icono nombre="alerta" :size="13" :grosor="2" />
      {{ error }}
    </p>

    <slot name="pie" />
  </div>
</template>

<script setup>
import Icono from './Icono.vue'

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  requerido: { type: Boolean, default: false },
  ayuda: { type: String, default: '' },
  icono: { type: String, default: '' },
  error: { type: String, default: '' }
})
</script>
