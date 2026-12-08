<template>
  <div class="columna-lateral">
    <!-- Solicitud en estudio -->
    <section class="card panel-estudio" aria-labelledby="titulo-estudio">
      <header class="panel-estudio__cabecera">
        <h2 id="titulo-estudio" class="panel-estudio__titulo">
          Solicitud en Estudio
        </h2>
        <span class="pastilla pastilla--alerta">{{ solicitud.estado }}</span>
      </header>

      <p class="panel-estudio__radicado">
        Radicado reciente <strong>#{{ solicitud.radicado }}</strong>
      </p>

      <dl class="panel-estudio__datos">
        <div>
          <dt>Línea</dt>
          <dd>{{ solicitud.linea }}</dd>
        </div>
        <div>
          <dt>Monto</dt>
          <dd>{{ formatearPesos(solicitud.monto) }}</dd>
        </div>
        <div>
          <dt>Cupo Solicitado</dt>
          <dd>{{ formatearPesos(solicitud.cupoSolicitado) }} COP</dd>
        </div>
      </dl>

      <p class="etiqueta-mini panel-estudio__rotulo">
        Cronograma en tiempo real
      </p>

      <ol class="panel-estudio__pasos">
        <li
          v-for="paso in solicitud.pasos"
          :key="paso.titulo"
          class="panel-estudio__paso"
          :class="`panel-estudio__paso--${paso.estado}`"
        >
          <span class="panel-estudio__circulo">
            <Icono
              v-if="paso.estado !== 'pendiente'"
              nombre="check"
              :size="9"
              :grosor="3.4"
            />
            <template v-else>·</template>
          </span>
          <div>
            <strong>{{ paso.titulo }}</strong>
            <p>{{ paso.detalle }}</p>
          </div>
        </li>
      </ol>

      <button class="btn btn--contorno btn--compacto" type="button" @click="creditoStore.verDocumentos()">
        Ver Documentos Aportados
      </button>
    </section>

    <!-- Mesa de asignación -->
    <PanelAsesoria />

    <!-- Certificado -->
    <section class="card panel-certificado" aria-labelledby="titulo-certificado">
      <span class="panel-certificado__icono" aria-hidden="true">
        <Icono nombre="certificado" :size="18" />
      </span>

      <h2 id="titulo-certificado" class="panel-certificado__titulo">
        Certificado de Saldo e Intereses
      </h2>

      <p class="panel-certificado__texto">
        Acreditación oficial del certificado de retención y deuda tributaria con
        firma digital certificada en línea.
      </p>

      <p v-if="certificado.expedido" class="panel-certificado__estado">
        Expedido el {{ certificado.fecha }}
      </p>

      <button
        class="btn btn--primario btn--compacto"
        type="button"
        @click="creditoStore.generarCertificado()"
      >
        <Icono nombre="descarga" :size="13" />
        Expedir Certificado Fiscal
      </button>
    </section>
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
const certificado = computed(() => creditoStore.certificado)
</script>
