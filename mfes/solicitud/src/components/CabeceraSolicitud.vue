<template>
  <header class="credito__cabecera">
    <div class="credito__fila">
      <span class="pill-suave">
        <Icono nombre="solicitud" :size="11" :grosor="2" />
        Financiamiento pyme estructurado
      </span>

      <span class="credito__guardado">
        <span class="punto-verde" aria-hidden="true"></span>
        Borrador guardado automáticamente {{ solicitudStore.guardado }}
      </span>
    </div>

    <div class="credito__titulo-fila">
      <h1 class="credito__titulo">{{ titulo }}</h1>

      <ol class="mini-stepper" aria-label="Pasos de la solicitud">
        <li
          v-for="(etiqueta, indice) in PASOS"
          :key="etiqueta"
          class="mini-stepper__item"
          :class="`mini-stepper__item--${estadoDe(indice + 1)}`"
          :aria-current="indice + 1 === paso ? 'step' : undefined"
        >
          <span class="mini-stepper__num">
            <Icono
              v-if="estadoDe(indice + 1) === 'hecho'"
              nombre="check"
              :size="11"
              :grosor="3"
            />
            <template v-else>{{ indice + 1 }}</template>
          </span>
          <span class="mini-stepper__label">{{ etiqueta }}</span>

          <span
            v-if="indice < PASOS.length - 1"
            class="mini-stepper__linea"
            :class="{ 'mini-stepper__linea--hecha': estadoDe(indice + 1) === 'hecho' }"
            aria-hidden="true"
          ></span>
        </li>
      </ol>
    </div>
  </header>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import { useSolicitudStore } from '@shared/stores/solicitud'

const props = defineProps({
  paso: { type: Number, required: true },
  titulo: { type: String, required: true }
})

const solicitudStore = useSolicitudStore()

const PASOS = ['Negocio', 'Monto y Plazo', 'Documentación', 'Confirmación y Firma']

const estadoDe = (indice) => {
  if (indice < props.paso) return 'hecho'
  if (indice === props.paso) return 'activo'
  return 'pendiente'
}
</script>
