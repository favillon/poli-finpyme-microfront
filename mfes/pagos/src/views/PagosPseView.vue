<template>
  <div class="pagos">
    <header class="pagos__cabecera">
      <span class="pagos__icono" aria-hidden="true">
        <Icono nombre="banco" :size="18" />
      </span>

      <div class="pagos__titulo-grupo">
        <h1 class="pagos__titulo">
          Gestión de Pagos PSE y Conciliación Fiscal
        </h1>
        <p class="pagos__subtitulo">
          Límite de Cupo de Trabajo ACH-CRC 2024-8849 · NIT 901.458.210-4 ·
          Ferretería El Progreso S.A.S
        </p>
      </div>

      <div class="pagos__resumen">
        <span class="pastilla pastilla--ok">
          <Icono nombre="check" :size="10" :grosor="3" />
          Cupo Disponible Completo
        </span>

        <div class="pagos__proximo">
          <p class="etiqueta-mini">Próximo débito</p>
          <strong>{{ pagoStore.cuota ? pagoStore.cuota.fecha : 'Sin cuotas' }}</strong>
        </div>

        <span class="pastilla pastilla--neutra">
          <Icono nombre="certificado" :size="11" />
          Certificado DIAN
        </span>
      </div>
    </header>

    <div v-if="pagoStore.mensaje" class="aviso aviso--accion" role="status">
      <span>{{ pagoStore.mensaje }}</span>
      <button
        class="aviso__cerrar"
        type="button"
        aria-label="Cerrar aviso"
        @click="pagoStore.eliminarMensaje()"
      >
        ×
      </button>
    </div>

    <div class="pagos__grid">
      <div class="pagos__columna">
        <LiquidacionCartera />
        <SeleccionRecaudo />
      </div>

      <PanelFiscal />
    </div>
  </div>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import LiquidacionCartera from '@/components/LiquidacionCartera.vue'
import SeleccionRecaudo from '@/components/SeleccionRecaudo.vue'
import PanelFiscal from '@/components/PanelFiscal.vue'
import { usePagoStore } from '@shared/stores/pagos'

const pagoStore = usePagoStore()
</script>
