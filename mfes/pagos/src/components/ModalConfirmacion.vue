<template>
  <dialog ref="dialogo" class="modal" @cancel.prevent="cancelar" @close="alCerrar">
    <div class="modal__caja">
      <h2 class="modal__titulo">{{ titulo }}</h2>
      <p class="modal__texto">{{ texto }}</p>

      <dl class="modal__datos">
        <slot />
      </dl>

      <div class="modal__acciones">
        <button
          class="btn btn--fantasma btn--compacto"
          type="button"
          :disabled="cargando"
          @click="cancelar"
        >
          Cancelar
        </button>
        <button
          class="btn btn--primario btn--compacto"
          type="button"
          :disabled="cargando"
          @click="emit('confirmar')"
        >
          {{ cargando ? 'Procesando...' : textoConfirmar }}
        </button>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'

const props = defineProps({
  abierto: { type: Boolean, default: false },
  titulo: { type: String, default: 'Confirmar operación' },
  texto: { type: String, default: '' },
  textoConfirmar: { type: String, default: 'Confirmar' },
  cargando: { type: Boolean, default: false }
})

const emit = defineEmits(['confirmar', 'cancelar'])

const dialogo = ref(null)

const sincronizar = () => {
  const elemento = dialogo.value
  if (!elemento) return

  if (props.abierto && !elemento.open) elemento.showModal()
  if (!props.abierto && elemento.open) elemento.close()
}

const cancelar = () => {
  if (!props.cargando) emit('cancelar')
}

const alCerrar = () => {
  if (props.abierto) emit('cancelar')
}

onMounted(sincronizar)
watch(() => props.abierto, sincronizar, { flush: 'post' })
</script>
