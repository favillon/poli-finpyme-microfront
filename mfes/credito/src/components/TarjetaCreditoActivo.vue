<template>
  <article class="card credito-activo" aria-labelledby="titulo-credito">
    <header class="credito-activo__cabecera">
      <div class="credito-activo__id">
        <span class="credito-activo__codigo">#{{ credito.codigo }}</span>
        <h2 id="titulo-credito" class="credito-activo__linea">
          {{ credito.linea }}
        </h2>
        <span class="pastilla pastilla--ok">{{ credito.estado }}</span>
      </div>

      <div class="credito-activo__acciones">
        <button class="btn-doc" type="button" @click="creditoStore.generarCertificado()">
          <Icono nombre="certificado" :size="13" />
          Generar Certificado
        </button>

        <span v-if="credito.declaracionAlDia" class="credito-activo__declaracion">
          <Icono nombre="check-circulo" :size="13" />
          Declaración al día · Vencimiento: {{ credito.vencimiento }}
        </span>
      </div>
    </header>

    <dl class="credito-activo__datos">
      <div>
        <dt>Monto Original</dt>
        <dd>{{ formatearPesos(credito.montoOriginal) }}</dd>
      </div>
      <div>
        <dt>Saldo Capital</dt>
        <dd>{{ formatearPesos(saldoCapital) }}</dd>
      </div>
      <div>
        <dt>Plazo / Progreso</dt>
        <dd>
          Cuota {{ credito.cuotasPagadas + 1 }} de {{ credito.totalCuotas }}
          <small>({{ porcentajeAvance }}%)</small>
        </dd>
      </div>
      <div>
        <dt>Tasa Efectiva Mensual</dt>
        <dd>
          {{ formatearPorcentaje(credito.tasaMensual, 2) }}
          <small>M.V.</small>
        </dd>
      </div>
      <div>
        <dt>Desembolso</dt>
        <dd>{{ credito.desembolso }}</dd>
      </div>
    </dl>

    <div class="credito-activo__amortizacion">
      <div class="amortizacion__linea">
        <span>
          Amortización acumulada:
          <strong>{{ formatearPesos(amortizadoTotal) }}</strong>
        </span>
        <span class="amortizacion__avance">{{ porcentajeAvance }}%</span>
      </div>

      <div class="amortizacion__barra" aria-hidden="true">
        <span :style="{ width: `${porcentajeAvance}%` }"></span>
      </div>

      <span class="amortizacion__remanente">
        Remanente: <strong>{{ formatearPesos(saldoCapital) }}</strong> COP
      </span>
    </div>

    <div v-if="proximaCuota" class="credito-activo__pago">
      <div class="pago__fecha">
        <span class="pago__icono" aria-hidden="true">
          <Icono nombre="calendario" :size="16" />
        </span>
        <div>
          <p class="etiqueta-mini">Próximo Vencimiento</p>
          <strong>{{ proximaCuota.fecha }}</strong>
          <span class="pastilla pastilla--alerta">
            {{ credito.diasRestantes }} días restantes
          </span>
        </div>
      </div>

      <div class="pago__monto">
        <p class="etiqueta-mini">Monto a pagar</p>
        <strong>{{ formatearPesos(proximaCuota.total) }} COP</strong>
        <small>
          Incluye capital e intereses calculados con beneficios de fomento
          FODAGPY
        </small>
      </div>

      <button
        class="btn btn--primario btn--compacto"
        type="button"
        @click="creditoStore.pagarCuota()"
      >
        <Icono nombre="transferir" :size="14" />
        Pagar cuota
      </button>
    </div>

    <div v-else class="credito-activo__pago credito-activo__pago--fin">
      <Icono nombre="check-circulo" :size="18" />
      Crédito pagado en su totalidad. No hay cuotas pendientes.
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCreditoStore } from '@shared/stores/credito'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const creditoStore = useCreditoStore()

const credito = computed(() => creditoStore.credito)
const proximaCuota = computed(() => creditoStore.proximaCuota)
const saldoCapital = computed(() => creditoStore.saldoCapital)
const amortizadoTotal = computed(() => creditoStore.amortizadoTotal)
const porcentajeAvance = computed(() => creditoStore.porcentajeAvance)
</script>
