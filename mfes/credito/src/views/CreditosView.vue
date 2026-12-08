<template>
  <div class="creditos">
    <header class="creditos__cabecera">
      <h1 class="creditos__titulo">Portafolio de Obligaciones Financieras</h1>

      <div class="tabs" role="tablist" aria-label="Vistas del portafolio">
        <button
          v-for="tab in TABS"
          :id="`tab-${tab.id}`"
          :key="tab.id"
          class="tabs__tab"
          :class="{ 'tabs__tab--activo': tabActivo === tab.id }"
          type="button"
          role="tab"
          :aria-selected="tabActivo === tab.id"
          :aria-controls="`panel-${tab.id}`"
          @click="tabActivo = tab.id"
        >
          {{ tab.etiqueta }}
          <span class="tabs__num">{{ tab.numero }}</span>
        </button>
      </div>
    </header>

    <div v-if="creditoStore.mensaje" class="aviso aviso--accion" role="status">
      <span>{{ creditoStore.mensaje }}</span>
      <button
        class="aviso__cerrar"
        type="button"
        aria-label="Cerrar aviso"
        @click="creditoStore.eliminarMensaje()"
      >
        ×
      </button>
    </div>

    <div
      :id="`panel-${tabActivo}`"
      role="tabpanel"
      :aria-labelledby="`tab-${tabActivo}`"
    >
      <div v-if="tabActivo === 'activo'" class="creditos__grid">
        <div class="creditos__columna">
          <TarjetaCreditoActivo />
          <TablaAmortizacion />
        </div>

        <PanelEstudioCredito />
      </div>

      <DetalleEstudio v-else-if="tabActivo === 'estudio'" />

      <HistorialCreditos v-else />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TarjetaCreditoActivo from '@/components/TarjetaCreditoActivo.vue'
import TablaAmortizacion from '@/components/TablaAmortizacion.vue'
import PanelEstudioCredito from '@/components/PanelEstudioCredito.vue'
import DetalleEstudio from '@/components/DetalleEstudio.vue'
import HistorialCreditos from '@/components/HistorialCreditos.vue'
import { useCreditoStore } from '@shared/stores/credito'

const creditoStore = useCreditoStore()

const TABS = [
  { id: 'activo', etiqueta: 'Crédito Activo', numero: 1 },
  { id: 'estudio', etiqueta: 'En Estudio', numero: 1 },
  { id: 'historial', etiqueta: 'Historial de Obligaciones', numero: 2 }
]

const tabActivo = ref('activo')
</script>
