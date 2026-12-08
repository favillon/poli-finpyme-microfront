<template>
  <section class="card tabla-amortizacion" aria-labelledby="titulo-amortizacion">
    <header class="tabla-amortizacion__cabecera">
      <div>
        <h2 id="titulo-amortizacion" class="tabla-amortizacion__titulo">
          Tabla de Amortización y Conciliación Fiscal
        </h2>
        <p class="tabla-amortizacion__texto">
          Plan de pagos proyectado. Incluye intereses causados y aportes
          FODAGPY (Interés negativo para DIAN).
        </p>
      </div>

      <div class="tabla-amortizacion__acciones">
        <button
          class="btn-doc btn-doc--azul"
          type="button"
          @click="creditoStore.exportar('Excel / CSV')"
        >
          <Icono nombre="descarga" :size="13" />
          Exportar Excel / CSV
        </button>
        <button
          class="btn-doc btn-doc--rojo"
          type="button"
          @click="creditoStore.exportar('PDF')"
        >
          <Icono nombre="archivo" :size="13" />
          Plan Oficial PDF
        </button>
      </div>
    </header>

    <div class="tabla-contenedor">
      <table class="tabla tabla--amortizacion">
        <thead>
          <tr>
            <th scope="col" class="tabla__num">#</th>
            <th scope="col">Vencimiento</th>
            <th scope="col">Capital</th>
            <th scope="col">
              Interés ({{ solicitudTasa }})
            </th>
            <th scope="col">FODAGPY</th>
            <th scope="col">Total cuota</th>
            <th scope="col">Estado</th>
            <th scope="col" class="tabla__accion-col"></th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="fila in tabla"
            :key="fila.numero"
            :class="`fila--${fila.estado}`"
          >
            <td class="tabla__num">{{ fila.numero }}</td>
            <td class="tabla__secundario">{{ fila.fecha }}</td>
            <td>{{ formatearPesos(fila.capital) }}</td>
            <td class="tabla__secundario">{{ formatearPesos(fila.interes) }}</td>
            <td class="tabla__secundario">{{ formatearPesos(fila.fodagpy) }}</td>
            <td class="tabla__total">{{ formatearPesos(fila.total) }}</td>
            <td>
              <span class="estado-chip" :class="`estado-chip--${fila.estado}`">
                <Icono v-if="fila.estado === 'pagada'" nombre="check" :size="9" :grosor="3.4" />
                {{ ETIQUETAS[fila.estado] }}
              </span>
            </td>
            <td class="tabla__accion-col">
              <button
                v-if="fila.estado === 'pendiente'"
                class="btn-doc btn-doc--primario"
                type="button"
                @click="creditoStore.pagarCuota()"
              >
                Pagar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="tabla-amortizacion__pie">
      <span>
        Mantenimiento: {{ credito.totalCuotas }} de
        {{ credito.totalCuotas }} cuotas pactadas · Tasa preferencial aplicada
        en cuota actual
      </span>
      <span>Capital fijo por tramo · Interés sobre saldo</span>
      <span>Retención en la fuente no aplica (Art. 383)</span>
    </footer>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCreditoStore } from '@shared/stores/credito'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const creditoStore = useCreditoStore()

const tabla = computed(() => creditoStore.tabla)
const credito = computed(() => creditoStore.credito)
const solicitudTasa = computed(() =>
  formatearPorcentaje(credito.value.tasaMensual, 1)
)

const ETIQUETAS = {
  pagada: 'Pago',
  pendiente: 'Próximo',
  proyectada: 'Progr.'
}
</script>
