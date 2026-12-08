<template>
  <div class="tarjetas-resumen">
    <!-- Próximo vencimiento -->
    <article class="tarjeta-resumen">
      <header class="tarjeta-resumen__cabecera">
        <span class="etiqueta-mini">Próximo vencimiento</span>
        <span class="pastilla" :class="proxima ? 'pastilla--ok' : 'pastilla--neutra'">
          {{ proxima ? credito.estado : 'Pagado' }}
        </span>
      </header>

      <template v-if="proxima">
        <p class="tarjeta-resumen__monto">
          COP {{ formatearPesos(proxima.total) }}
        </p>

        <p class="tarjeta-resumen__detalle">
          Cuota {{ proxima.numero }} · Vence en
          <strong>{{ credito.diasRestantes }} días</strong>
          <span class="tarjeta-resumen__fecha">{{ proxima.fecha }}</span>
        </p>

        <div class="tarjeta-resumen__pie tarjeta-resumen__pie--columna">
          <button
            class="btn btn--primario"
            type="button"
            :disabled="pagando"
            @click="pagar"
          >
            <Icono nombre="banco" :size="14" />
            {{ pagando ? 'Procesando pago...' : 'Pagar cuota con PSE' }}
          </button>
          <small>Sin cobros por transacción bancaria ACH</small>
        </div>
      </template>

      <template v-else>
        <p class="tarjeta-resumen__monto">COP $0</p>
        <p class="tarjeta-resumen__detalle">
          Crédito pagado en su totalidad
        </p>

        <div class="tarjeta-resumen__pie tarjeta-resumen__pie--columna">
          <RouterLink to="/creditos" class="btn btn--contorno">
            Ver historial de pagos
          </RouterLink>
          <small>No tienes cuotas pendientes</small>
        </div>
      </template>
    </article>

    <!-- Saldo capital -->
    <article class="tarjeta-resumen">
      <header class="tarjeta-resumen__cabecera">
        <span class="etiqueta-mini">Saldo capital activo</span>
        <span class="pastilla pastilla--neutra">
          Crédito {{ credito.codigo }}
        </span>
      </header>

      <p class="tarjeta-resumen__monto">
        COP {{ formatearPesos(saldoCapital) }}
      </p>

      <dl class="tarjeta-resumen__mini">
        <div>
          <dt>Amortizado</dt>
          <dd>{{ formatearPesos(amortizadoTotal) }}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{{ formatearPesos(credito.montoOriginal) }}</dd>
        </div>
      </dl>

      <div class="tarjeta-resumen__progreso" aria-hidden="true">
        <span :style="{ width: `${porcentajeAvance}%` }"></span>
      </div>

      <div class="tarjeta-resumen__pie">
        <div>
          <span class="tarjeta-resumen__rotulo">Tasa Efectiva Anual</span>
          <strong>{{ formatearPorcentaje(tea, 1) }} E.A.</strong>
        </div>
        <div>
          <span class="tarjeta-resumen__rotulo">Plazo restante</span>
          <strong>{{ cuotasRestantes }} Meses</strong>
        </div>
      </div>
    </article>

    <!-- Cupo pre-aprobado -->
    <article class="tarjeta-resumen tarjeta-resumen--cupo">
      <header class="tarjeta-resumen__cabecera">
        <span class="etiqueta-mini">Cupo pre-aprobado</span>
        <span class="pastilla pastilla--ok">
          <Icono nombre="flecha-arriba" :size="11" :grosor="2.4" />
          {{ cupo.estado }}
        </span>
      </header>

      <p class="tarjeta-resumen__monto">
        COP {{ formatearPesos(cupo.monto) }}
      </p>

      <p class="tarjeta-resumen__detalle">
        Tasa preferencial <strong>{{ formatearPorcentaje(cupo.tasaMes, 2) }} Mes</strong>
      </p>

      <p class="tarjeta-resumen__nota">{{ cupo.nota }}</p>

      <div class="tarjeta-resumen__pie tarjeta-resumen__pie--columna">
        <button
          class="btn btn--contorno"
          type="button"
          @click="cuentaStore.simularDesembolso()"
        >
          <Icono nombre="calendario" :size="14" />
          Simular nuevo desembolso
        </button>
        <small>{{ cupo.desembolso }}</small>
      </div>
    </article>
  </div>

  <!-- Resultado de la simulación -->
  <div v-if="cuentaStore.simulacion" class="simulacion">
    <div>
      <p class="etiqueta-mini">Simulación de desembolso</p>
      <p class="simulacion__texto">
        Monto <strong>COP {{ formatearPesos(cuentaStore.simulacion.monto) }}</strong>
        a <strong>{{ cuentaStore.simulacion.plazo }} meses</strong> ·
        Tasa {{ formatearPorcentaje(cuentaStore.cupo.tasaMes, 2) }} mes
      </p>
    </div>

    <div class="simulacion__cuota">
      <span>Cuota estimada</span>
      <strong>COP {{ formatearPesos(cuentaStore.cuotaSimulada) }}</strong>
    </div>

    <button
      class="btn btn--fantasma btn--compacto"
      type="button"
      @click="cuentaStore.cerrarSimulacion()"
    >
      Cerrar
    </button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'
import { useCreditoStore } from '@shared/stores/credito'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const cuentaStore = useCuentaStore()
const creditoStore = useCreditoStore()

const credito = computed(() => creditoStore.credito)
const proxima = computed(() => creditoStore.proximaCuota)
const saldoCapital = computed(() => creditoStore.saldoCapital)
const amortizadoTotal = computed(() => creditoStore.amortizadoTotal)
const porcentajeAvance = computed(() => creditoStore.porcentajeAvance)
const cuotasRestantes = computed(() => creditoStore.cuotasRestantes)
const tea = computed(() => creditoStore.tea)
const cupo = computed(() => cuentaStore.cupo)

const pagando = ref(false)

const pagar = async () => {
  pagando.value = true
  await new Promise((resolve) => setTimeout(resolve, 700))
  creditoStore.pagarCuota()
  pagando.value = false
}
</script>
