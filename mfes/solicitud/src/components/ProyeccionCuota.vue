<template>
  <aside class="proyeccion" aria-labelledby="titulo-proyeccion">
    <div class="proyeccion__cabecera">
      <h2 id="titulo-proyeccion" class="proyeccion__etiqueta">
        Proyección de cuota
      </h2>
      <span class="proyeccion__badge">
        <Icono nombre="check" :size="10" :grosor="3" />
        Tasa fija {{ formatearPorcentaje(solicitudStore.tasaMensual, 1) }} M.V.
      </span>
    </div>

    <div>
      <p class="proyeccion__rotulo">Cuota mensual estimada</p>
      <p class="proyeccion__monto">
        {{ proyeccion ? formatearPesos(proyeccion.cuota) : '—' }}
        <small>COP / mes</small>
      </p>
      <p v-if="proyeccion" class="proyeccion__nota">
        Total a amortizar en {{ proyeccion.plazo }} meses pagos mensuales
      </p>
    </div>

    <div v-if="proyeccion" class="composicion">
      <p class="proyeccion__rotulo">Composición mensual de pagos</p>

      <div class="composicion__barra" role="img" :aria-label="leyendaAccesible">
        <span
          v-for="segmento in proyeccion.segmentos"
          :key="segmento.etiqueta"
          :style="{
            width: `${segmento.porcentaje}%`,
            background: COLORES[segmento.etiqueta]
          }"
        ></span>
      </div>

      <div class="composicion__leyenda">
        <span v-for="segmento in proyeccion.segmentos" :key="segmento.etiqueta">
          <i :style="{ background: COLORES[segmento.etiqueta] }"></i>
          {{ segmento.porcentaje }}% {{ segmento.etiqueta }}
        </span>
      </div>
    </div>

    <div v-if="proyeccion" class="desglose">
      <p class="desglose__titulo">Desglose transparente (sin costos ocultos)</p>

      <div class="desglose__fila">
        <span>Abono a capital estimado</span>
        <strong>COP {{ formatearPesos(proyeccion.abonoCapital) }}</strong>
      </div>

      <div class="desglose__fila">
        <span>
          Intereses corrientes
          <small>({{ formatearPorcentaje(solicitudStore.tasaMensual, 1) }} M.V.)</small>
        </span>
        <strong>COP {{ formatearPesos(proyeccion.interes) }}</strong>
      </div>

      <div class="desglose__fila">
        <span>
          Fondo Garantía FODAGPY
          <small>(Ley PyME)</small>
        </span>
        <strong>COP {{ formatearPesos(proyeccion.fodagpy) }}</strong>
      </div>

      <div class="desglose__fila">
        <span>Estudio de crédito y desembolso</span>
        <strong>COP $0 <small>(Gratuito)</small></strong>
      </div>
    </div>

    <div class="legal">
      <Icono nombre="escudo" :size="14" />
      <div>
        <strong>Transparencia y Seguridad Legal</strong>
        Operación supervisada por la Superintendencia Financiera de Colombia.
        Tasa preferencial Ley 590 y Dec. 957.
      </div>
    </div>

    <div class="proyeccion__pie">
      <Icono nombre="reloj" :size="14" />
      <div>
        <span>Tiempo de desembolso</span>
        <strong>24 horas hábiles</strong>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useSolicitudStore } from '@shared/stores/solicitud'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const solicitudStore = useSolicitudStore()

const proyeccion = computed(() => solicitudStore.proyeccion)

const COLORES = {
  Capital: '#3b82f6',
  Interés: '#94a3b8',
  FODAGPY: '#0d9488'
}

const leyendaAccesible = computed(() =>
  proyeccion.value
    ? proyeccion.value.segmentos
        .map((s) => `${s.etiqueta} ${formatearPesos(s.valor)}`)
        .join(', ')
    : 'Sin simulación'
)
</script>
