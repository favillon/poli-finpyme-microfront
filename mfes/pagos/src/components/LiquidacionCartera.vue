<template>
  <section class="card liquidacion" aria-labelledby="titulo-liquidacion">
    <header class="liquidacion__cabecera">
      <div class="liquidacion__id">
        <span class="liquidacion__icono" aria-hidden="true">
          <Icono nombre="credito" :size="15" />
        </span>
        <div>
          <p class="etiqueta-mini">
            Cuota vigente #{{ cuota ? cuota.numero : '—' }} de
            {{ credito.totalCuotas }}
          </p>
          <h2 id="titulo-liquidacion" class="liquidacion__titulo">
            Liquidación Mensual de Cartera
          </h2>
          <p class="liquidacion__subtitulo">
            Crédito Empresarial Decreto 957 · Tasa L.B.R. +
            {{ formatearPorcentaje(credito.tasaMensual, 2) }} E.A.
          </p>
        </div>
      </div>

      <div class="liquidacion__limite">
        <p class="etiqueta-mini">Fecha límite operación</p>
        <strong>{{ cuota ? cuota.fecha : '—' }}</strong>
      </div>
    </header>

    <div class="liquidacion__cuerpo">
      <div class="liquidacion__monto">
        <p class="etiqueta-mini">Valor a liquidar</p>
        <p class="liquidacion__valor">
          {{ cuota ? formatearPesos(cuota.total) : '—' }}
          <small>COP</small>
        </p>
      </div>

      <dl class="liquidacion__desglose">
        <div class="desglose-grupo">
          <dt class="desglose-grupo__titulo">Desglose técnico</dt>

          <div class="desglose-grupo__fila">
            <span>Capital</span>
            <dd>{{ cuota ? formatearPesos(cuota.capital) : '—' }}</dd>
          </div>
          <div class="desglose-grupo__fila">
            <span>Intereses corrientes</span>
            <dd>{{ cuota ? formatearPesos(cuota.interes) : '—' }}</dd>
          </div>
          <div class="desglose-grupo__fila">
            <span>Fondo FODAGPY</span>
            <dd>{{ cuota ? formatearPesos(cuota.fodagpy) : '—' }}</dd>
          </div>
        </div>

        <div class="desglose-grupo">
          <dt class="desglose-grupo__titulo">Cargos fiscales</dt>

          <div class="desglose-grupo__fila">
            <span>GMF 4x1000</span>
            <dd class="desglose-grupo__cero">$0 <small>Exento</small></dd>
          </div>
          <div class="desglose-grupo__fila">
            <span>Seguro de vida</span>
            <dd class="desglose-grupo__cero">$0 <small>Incluido</small></dd>
          </div>
          <div class="desglose-grupo__fila">
            <span>Retención en la fuente</span>
            <dd class="desglose-grupo__cero">$0 <small>No aplica</small></dd>
          </div>
        </div>
      </dl>
    </div>

    <div class="liquidacion__aviso">
      <Icono nombre="info" :size="13" />
      <span>
        Aviso de amortización:
        <strong>{{ porcentajeAvance }}% pagado</strong> ·
        {{ cuotasRestantes }} cuota(s) restantes ·
        <strong>{{ formatearPesos(saldoCapital) }} COP</strong>
      </span>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCreditoStore } from '@shared/stores/credito'
import { usePagoStore } from '@shared/stores/pagos'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const creditoStore = useCreditoStore()
const pagoStore = usePagoStore()

const credito = computed(() => creditoStore.credito)
const cuota = computed(() => pagoStore.cuota)
const porcentajeAvance = computed(() => creditoStore.porcentajeAvance)
const saldoCapital = computed(() => creditoStore.saldoCapital)
const cuotasRestantes = computed(() =>
  credito.value.totalCuotas - credito.value.cuotasPagadas
)
</script>
