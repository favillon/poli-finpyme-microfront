<template>
  <div class="columna-lateral">
    <!-- Auditor fiscal -->
    <section class="card fiscal" aria-labelledby="titulo-fiscal">
      <header class="fiscal__cabecera">
        <span class="fiscal__icono" aria-hidden="true">
          <Icono nombre="archivo" :size="16" />
        </span>
        <div>
          <h2 id="titulo-fiscal" class="fiscal__titulo">
            Auditor Cuadrable y Certificado Tributario
          </h2>
          <span class="pastilla pastilla--neutra">Año gravable 2026</span>
        </div>
      </header>

      <p class="fiscal__texto">
        Descargue el certificado anual de retenciones, intereses y saldos a
        favor para su declaración de renta.
      </p>

      <button
        class="btn btn--primario btn--compacto"
        type="button"
        @click="pagoStore.descargarCertificadoAnual()"
      >
        <Icono nombre="descarga" :size="13" />
        Descargar Extracto Consolidado Anual
      </button>

      <p class="fiscal__nota">
        Cumple exigencias Art. 115 del Estatuto Tributario
      </p>
    </section>

    <!-- Historial -->
    <section class="card historial" aria-labelledby="titulo-historial">
      <header class="historial__cabecera">
        <h2 id="titulo-historial" class="historial__titulo">
          Historial de Cuotas y Facturas Aplicadas
        </h2>
        <span class="pastilla pastilla--ok">
          {{ pagoStore.totalPagadas }} Pagadas
        </span>
      </header>

      <ul class="historial__lista">
        <li v-for="item in pagoStore.historial" :key="item.referencia">
          <div class="historial__linea">
            <span class="historial__check" aria-hidden="true">
              <Icono nombre="check" :size="9" :grosor="3.4" />
            </span>
            <strong>Cuota {{ item.numero }} de 12</strong>
            <span class="pastilla pastilla--ok">{{ item.estado }}</span>
          </div>

          <p class="historial__monto">
            {{ formatearPesos(item.monto) }} COP
            <span>· {{ item.fecha }}</span>
          </p>

          <p class="historial__ref">
            Ref. {{ item.referencia }} · PDF · XML DIAN
          </p>
        </li>
      </ul>

      <p class="historial__nota">
        Los comprobantes cuentan con firma digital verificable ante la DIAN
        según Resolución 000046.
      </p>
    </section>
  </div>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import { usePagoStore } from '@shared/stores/pagos'
import { formatearPesos } from '@shared/utils/formato'

const pagoStore = usePagoStore()
</script>
