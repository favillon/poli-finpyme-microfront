<template>
  <div class="otp" :class="{ 'otp--error': error }">
    <input
      v-for="i in length"
      :key="i"
      :ref="(el) => setRef(el, i - 1)"
      class="otp__input"
      type="text"
      inputmode="numeric"
      autocomplete="one-time-code"
      maxlength="1"
      :value="digitos[i - 1]"
      :disabled="disabled"
      :aria-label="`Dígito ${i} de ${length}`"
      @input="alEscribir($event, i - 1)"
      @keydown="alTeclear($event, i - 1)"
      @paste.prevent="alPegar($event)"
      @focus="$event.target.select()"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  length: { type: Number, default: 6 },
  disabled: { type: Boolean, default: false },
  error: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'complete'])

const inputs = []

const setRef = (el, i) => {
  if (el) inputs[i] = el
}

const digitos = computed(() =>
  Array.from({ length: props.length }, (_, i) => props.modelValue[i] ?? '')
)

const emitir = (valor) => {
  emit('update:modelValue', valor)

  if (valor.length === props.length) emit('complete', valor)
}

const alEscribir = (evento, i) => {
  const entrada = evento.target.value.replace(/\D/g, '')

  if (!entrada) {
    evento.target.value = props.modelValue[i] ?? ''
    return
  }

  const base = Array.from(
    { length: props.length },
    (_, k) => props.modelValue[k] ?? ''
  )

  entrada
    .split('')
    .forEach((digito, k) => {
      if (i + k < props.length) base[i + k] = digito
    })

  emitir(base.join('').slice(0, props.length))

  const destino = Math.min(i + entrada.length, props.length - 1)
  inputs[destino]?.focus()
}

const alTeclear = (evento, i) => {
  if (evento.key === 'Backspace' && !props.modelValue[i] && i > 0) {
    evento.preventDefault()

    const base = Array.from(
      { length: props.length },
      (_, k) => props.modelValue[k] ?? ''
    )
    base[i - 1] = ''

    emitir(base.join('').slice(0, props.length))
    inputs[i - 1]?.focus()
    return
  }

  if (evento.key === 'ArrowLeft' && i > 0) inputs[i - 1]?.focus()
  if (evento.key === 'ArrowRight' && i < props.length - 1) inputs[i + 1]?.focus()
}

const alPegar = (evento) => {
  const texto = (evento.clipboardData?.getData('text') ?? '')
    .replace(/\D/g, '')
    .slice(0, props.length)

  if (!texto) return

  emitir(texto)
  inputs[Math.min(texto.length, props.length - 1)]?.focus()
}

const enfocar = () => inputs[0]?.focus()

defineExpose({ enfocar })
</script>
