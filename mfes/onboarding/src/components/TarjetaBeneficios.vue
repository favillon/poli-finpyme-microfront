<template>
  <div class="card tarjeta-lateral">
    <h3 class="tarjeta-lateral__titulo">
      <span class="icono-circulo">
        <Icono nombre="check" :size="15" :grosor="2.4" />
      </span>
      <span>
        Beneficios de tu cuenta FinPyme
        <span class="tarjeta-lateral__sub">
          Diseñados para la micro y pequeña empresa
        </span>
      </span>
    </h3>

    <ul class="beneficios">
      <li v-for="b in BENEFICIOS" :key="b.titulo" class="beneficio">
        <Icono class="beneficio__icono" :nombre="b.icono" :size="14" />
        <div>
          <div class="beneficio__titulo">{{ b.titulo }}</div>
          <p class="beneficio__texto">{{ b.texto }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'

const BENEFICIOS = [
  {
    icono: 'candado',
    titulo: 'Sin costos de apertura',
    texto: '0 comisiones de estudio y 0 cobros ocultos sobre el desembolso.'
  },
  {
    icono: 'reloj',
    titulo: 'Simulador en tiempo real',
    texto: 'Cálculo del flujo con tabla de amortización clara antes de firmar.'
  },
  {
    icono: 'escudo',
    titulo: 'Decreto 957 de 2019',
    texto: 'Validación automática de tamaño para acceder a tasas preferenciales.'
  }
]
</script>

<style scoped>
.beneficio__icono {
  color: var(--teal-600);
  margin-top: 2px;
  flex-shrink: 0;
}
</style>
