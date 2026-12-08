<template>
  <aside class="lateral">
    <RouterLink to="/inicio" class="lateral__marca" aria-label="FinPyme, ir al resumen">
      <span class="marca__simbolo" aria-hidden="true">F</span>
      <span class="marca__texto">
        <span class="marca__nombre">FinPyme</span>
        <span class="marca__pais">CRÉDITO PYME · COL</span>
      </span>
    </RouterLink>

    <nav class="lateral__nav" aria-label="Navegación de la cuenta">
      <template v-for="item in NAVEGACION" :key="item.etiqueta">
        <RouterLink
          v-if="item.to"
          :to="item.to"
          class="lateral__enlace"
          active-class="lateral__enlace--activo"
        >
          <Icono :nombre="item.icono" :size="16" />
          <span>{{ item.etiqueta }}</span>
        </RouterLink>

        <span
          v-else
          class="lateral__enlace lateral__enlace--pronto"
          aria-disabled="true"
          :title="`${item.etiqueta}: módulo no incluido en esta demo`"
        >
          <Icono :nombre="item.icono" :size="16" />
          <span>{{ item.etiqueta }}</span>
          <small>pronto</small>
        </span>
      </template>
    </nav>

    <div class="lateral__pie">
      <div class="lateral__usuario">
        <span class="lateral__avatar" aria-hidden="true">
          {{ cuentaStore.usuario.iniciales }}
        </span>
        <span class="lateral__usuario-texto">
          <strong>{{ cuentaStore.usuario.nombre }}</strong>
          <span>{{ cuentaStore.usuario.cargo }}</span>
        </span>
        <Icono nombre="chevron-derecha" :size="14" class="lateral__chevron" />
      </div>

      <p class="lateral__sfc">
        <Icono nombre="escudo" :size="13" />
        SFC Certificada SSL 256-bit
      </p>
    </div>
  </aside>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()

const NAVEGACION = [
  { etiqueta: 'Inicio / Resumen', icono: 'inicio', to: '/inicio' },
  { etiqueta: 'Mis Créditos', icono: 'credito', to: '/creditos' },
  { etiqueta: 'Solicitud de Crédito', icono: 'solicitud', to: '/solicitud' },
  { etiqueta: 'Gestión de Pagos PSE', icono: 'transferir', to: '/pagos' },
  { etiqueta: 'Documentos y Empresa', icono: 'carpeta', to: '/documentos' }
]
</script>
