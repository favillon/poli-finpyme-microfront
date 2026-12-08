<template>
  <section class="card historial-creditos" aria-labelledby="titulo-historial-creditos">
    <header class="historial-creditos__cabecera">
      <div>
        <h2 id="titulo-historial-creditos" class="modulo__titulo">
          Historial de Obligaciones
        </h2>
        <p class="modulo__subtitulo">
          Créditos cerrados en los últimos 24 meses con FinPyme
        </p>
      </div>

      <span class="pastilla pastilla--ok">
        {{ historial.length }} cerrados
      </span>
    </header>

    <div class="tabla-contenedor">
      <table class="tabla tabla--amortizacion">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Línea</th>
            <th scope="col">Monto</th>
            <th scope="col">Plazo</th>
            <th scope="col">Desembolso</th>
            <th scope="col">Vencimiento</th>
            <th scope="col">Estado</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="credito in historial" :key="credito.codigo">
            <td class="tabla__documento">{{ credito.codigo }}</td>
            <td class="tabla__secundario">{{ credito.linea }}</td>
            <td>{{ formatearPesos(credito.monto) }}</td>
            <td class="tabla__secundario">{{ credito.plazo }} meses</td>
            <td class="tabla__secundario">{{ credito.desembolso }}</td>
            <td class="tabla__secundario">{{ credito.vencimiento }}</td>
            <td>
              <span class="estado-chip estado-chip--pagada">
                <Icono nombre="check" :size="9" :grosor="3.4" />
                {{ credito.estado }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="historial-creditos__pie">
      <span>
        Total desembolsado histórico:
        <strong>{{ formatearPesos(totalDesembolsado) }}</strong>
      </span>
      <span>Sin mora registrada · Calificación A en centrales de riesgo</span>
    </footer>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCreditoStore } from '@shared/stores/credito'
import { formatearPesos } from '@shared/utils/formato'

const creditoStore = useCreditoStore()

const historial = computed(() => creditoStore.historial)

const totalDesembolsado = computed(() =>
  historial.value.reduce((total, credito) => total + credito.monto, 0)
)
</script>
