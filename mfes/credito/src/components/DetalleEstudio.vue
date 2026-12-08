<template>
  <div class="creditos__grid">
    <div class="creditos__columna">
      <section class="card estudio" aria-labelledby="titulo-estudio-tab">
        <header class="estudio__cabecera">
          <div>
            <p class="etiqueta-mini">Solicitud en estudio</p>
            <h2 id="titulo-estudio-tab" class="estudio__titulo">
              Radicado #{{ solicitud.radicado }}
              <span class="pastilla pastilla--alerta">{{ solicitud.estado }}</span>
            </h2>
            <p class="estudio__meta">
              Línea <strong>{{ solicitud.linea }}</strong> ·
              Monto <strong>{{ formatearPesos(solicitud.monto) }}</strong> ·
              Cupo solicitado
              <strong>{{ formatearPesos(solicitud.cupoSolicitado) }}</strong>
            </p>
          </div>

          <button class="btn-doc" type="button" @click="creditoStore.verDocumentos()">
            <Icono nombre="archivo" :size="13" />
            Documentos aportados
          </button>
        </header>

        <ol class="estudio__pasos" aria-label="Etapas del estudio de crédito">
          <li
            v-for="(paso, indice) in solicitud.pasos"
            :key="paso.titulo"
            class="estudio__paso"
            :class="`estudio__paso--${paso.estado}`"
            :aria-current="paso.estado === 'activo' ? 'step' : undefined"
          >
            <span class="estudio__circulo">
              <Icono
                v-if="paso.estado !== 'pendiente'"
                nombre="check"
                :size="10"
                :grosor="3.4"
              />
              <template v-else>{{ indice + 1 }}</template>
            </span>

            <div class="estudio__texto">
              <strong>{{ paso.titulo }}</strong>
              <p>{{ paso.detalle }}</p>
            </div>

            <span class="pastilla" :class="ESTILOS[paso.estado]">
              {{ ETIQUETAS[paso.estado] }}
            </span>
          </li>
        </ol>

        <p class="estudio__nota">
          <Icono nombre="escudo" :size="14" />
          El comité evalúa facturación electrónica, obligaciones DIAN y
          comportamiento en centrales de riesgo. No se solicitan fiadores
          adicionales para este rango de cupo.
        </p>
      </section>
    </div>

    <div class="columna-lateral">
      <PanelAsesoria />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import PanelAsesoria from './PanelAsesoria.vue'
import { useCreditoStore } from '@shared/stores/credito'
import { formatearPesos } from '@shared/utils/formato'

const creditoStore = useCreditoStore()
const solicitud = computed(() => creditoStore.solicitud)

const ETIQUETAS = {
  hecho: 'Completado',
  activo: 'En curso',
  pendiente: 'Pendiente'
}

const ESTILOS = {
  hecho: 'pastilla--ok',
  activo: 'pastilla--alerta',
  pendiente: 'pastilla--neutra'
}
</script>
