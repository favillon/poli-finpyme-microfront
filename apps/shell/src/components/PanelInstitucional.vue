<template>
  <aside class="panel-marca" aria-label="Información institucional FinPyme">
    <div class="panel-marca__top">
      <span class="pill-linea">Fintech regulada Colombia</span>
      <span class="panel-marca__auditoria">
        <Icono nombre="check" :size="12" :grosor="2.6" />
        Auditoría vigente
      </span>
    </div>

    <p class="panel-marca__eyebrow">Ecosistema pyme</p>

    <h2>Liquidez ágil para potenciar la industria colombiana</h2>

    <p class="panel-marca__texto">
      Más de $14.000 millones de pesos colocados en ferreterías, textiles,
      comercios y agroindustria con desembolsos ágiles en cuenta corriente o de
      ahorros.
    </p>

    <div class="tasa">
      <svg
        class="tasa__grafico"
        width="76"
        height="32"
        viewBox="0 0 76 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M1 26 12 21 22 24 33 15 43 18 54 9 65 13 75 4"
          stroke="#4ade80"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M1 26 12 21 22 24 33 15 43 18 54 9 65 13 75 4V32H1z"
          fill="url(#gradiente-tasa)"
          opacity="0.28"
        />
        <defs>
          <linearGradient id="gradiente-tasa" x1="0" y1="0" x2="0" y2="1">
            <stop stop-color="#4ade80" />
            <stop offset="1" stop-color="#4ade80" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <p class="tasa__etiqueta">Tasa preferencial pyme</p>
      <p class="tasa__valor">
        1.48<small>% N.A.V</small>
      </p>

      <div class="tasa__pie">
        <span class="tasa__ok">
          <span class="punto-verde" aria-hidden="true"></span>
          Disponibilidad inmediata PSE
        </span>
        <span class="tasa__ok">99.98% uptime</span>
      </div>
    </div>

    <ul class="panel-marca__lista">
      <li v-for="f in FORTALEZAS" :key="f.titulo" class="panel-marca__item">
        <Icono :nombre="f.icono" :size="15" />
        <div>
          <strong>{{ f.titulo }}</strong>
          <p>{{ f.texto }}</p>
        </div>
      </li>
    </ul>

    <div class="panel-marca__pie">
      <span>Bogotá · Medellín · Cali · Barranquilla</span>
      <span class="panel-marca__red">
        <Icono nombre="red" :size="12" />
        Red Nacional
      </span>
    </div>
  </aside>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'

const FORTALEZAS = [
  {
    icono: 'escudo',
    titulo: 'Supervisión y Conformidad Normativa',
    texto:
      'Vigilado por lineamientos de la Superintendencia Financiera y políticas internas MiCrédito para operaciones de crédito presencial.'
  },
  {
    icono: 'transferir',
    titulo: 'Desembolsos directos vía ACH / PSE',
    texto:
      'Fondos acreditados mediante transferencias bancarias verificadas. Disponible a cualquier entidad en menos de 2 horas.'
  },
  {
    icono: 'candado',
    titulo: 'Tasa fija de fomento PyME',
    texto:
      'Condiciones preferenciales sin cargos ocultos de intermediación ni ventas atadas de seguros no consentidos.'
  }
]
</script>
