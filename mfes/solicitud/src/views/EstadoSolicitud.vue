<!--
Este componente representa una vista reactiva donde cualquier modificación del estado se refleja
automáticamente en pantalla. El comportamiento está alineado con la filosofía Flux descrita en la
lectura fundamental.
-->

<template>
  <div class="contenedor pagina-solicitud">
    <div class="card card--form" style="max-width: 620px">
      <p class="eyebrow">Proceso de crédito</p>
      <h2 class="titulo" style="font-size: 24px">Estado de Solicitud</h2>

      <span class="badge" :class="claseEstado" aria-live="polite">
        {{ solicitudStore.estado }}
      </span>

      <div v-if="empresaStore.empresa" class="aviso">
        Empresa registrada: <strong>{{ empresaStore.empresa.razonSocial }}</strong>
        (NIT {{ empresaStore.empresa.nit }})
      </div>

      <div v-else class="error">
        No hay empresa registrada en el store.
      </div>

      <dl v-if="empresaStore.empresa" class="datos">
        <dt>Representante</dt>
        <dd>{{ empresaStore.empresa.nombreRepresentante }}</dd>
        <dt>Estado empresa</dt>
        <dd>{{ empresaStore.estado }}</dd>
        <dt>Correo</dt>
        <dd>{{ empresaStore.empresa.email }}</dd>
      </dl>

      <button
        class="btn btn--primario"
        type="button"
        style="margin-top: 24px"
        :disabled="solicitudStore.estado === 'Enviada'"
        @click="solicitudStore.enviarSolicitud()"
      >
        {{ solicitudStore.estado === 'Enviada' ? 'Solicitud enviada' : 'Enviar solicitud' }}
      </button>

      <p class="login">
        <RouterLink to="/">← Volver al inicio</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSolicitudStore } from '@shared/stores/solicitud'
import { useEmpresaStore } from '@shared/stores/empresa'

const solicitudStore = useSolicitudStore()
const empresaStore = useEmpresaStore()

const claseEstado = computed(() => ({
  enviada: solicitudStore.estado === 'Enviada',
  borrador: solicitudStore.estado === 'Borrador'
}))
</script>
