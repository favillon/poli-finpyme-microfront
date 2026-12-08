<template>
  <section class="tramite" aria-labelledby="titulo-tramite">
    <header class="tramite__cabecera">
      <span class="tramite__icono" aria-hidden="true">
        <Icono nombre="ticket" :size="18" />
      </span>

      <div class="tramite__texto">
        <h2 id="titulo-tramite" class="tramite__titulo">
          Solicitud en Trámite #{{ solicitud.id }}
          <span class="pastilla pastilla--alerta">{{ solicitud.estado }}</span>
        </h2>
        <p class="tramite__meta">
          Monto solicitado: <strong>COP {{ formatearPesos(solicitud.monto) }}</strong>
          · Plazo: <strong>{{ solicitud.plazo }}</strong>
          · Destino: <strong>{{ solicitud.destino }}</strong>
          · Radicado: <strong>{{ solicitud.radicado }}</strong>
        </p>
      </div>

      <div class="tramite__asesor">
        <span class="lateral__avatar lateral__avatar--asesor" aria-hidden="true">
          {{ inicialesAsesor }}
        </span>
        <div>
          <p class="etiqueta-mini">Asesor de Negocios</p>
          <strong>{{ asesor.nombre }}</strong>
          <span class="tramite__asesor-cargo">{{ asesor.cargo }}</span>
        </div>
        <button class="btn btn--exito btn--compacto" type="button" @click="contactar">
          Contactar
        </button>
      </div>
    </header>

    <ol class="tramite__pasos" aria-label="Etapas de la solicitud">
      <li
        v-for="(paso, i) in solicitud.pasos"
        :key="paso.titulo"
        class="tramite__paso"
        :class="`tramite__paso--${paso.estado}`"
        :aria-current="paso.estado === 'activo' ? 'step' : undefined"
      >
        <span class="tramite__circulo">
          <Icono
            v-if="paso.estado === 'hecho'"
            nombre="check"
            :size="12"
            :grosor="3"
          />
          <template v-else>{{ i + 1 }}</template>
        </span>

        <span class="tramite__paso-texto">
          <strong>{{ paso.titulo }}</strong>
          <span>{{ paso.detalle }}</span>
        </span>

        <span
          v-if="i < solicitud.pasos.length - 1"
          class="tramite__linea"
          :class="{ 'tramite__linea--hecha': paso.estado === 'hecho' }"
          aria-hidden="true"
        ></span>
      </li>
    </ol>

    <div class="tramite__nota">
      <Icono nombre="escudo" :size="15" />
      <p>{{ solicitud.nota }}</p>
      <button class="tramite__enlace" type="button" @click="verTrayectoria">
        Ver trayectoria detallada
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'
import { useSolicitudStore } from '@shared/stores/solicitud'
import { formatearPesos } from '@shared/utils/formato'

const router = useRouter()
const cuentaStore = useCuentaStore()
const solicitudStore = useSolicitudStore()

const solicitud = computed(() => solicitudStore.tramite)
const asesor = computed(() => solicitudStore.tramite.asesor)

const inicialesAsesor = computed(() =>
  asesor.value.nombre
    .split(' ')
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
)

const contactar = () => {
  cuentaStore.mensaje = `Solicitud de contacto enviada a ${asesor.value.nombre}.`
}

const verTrayectoria = () => {
  router.push('/solicitud/estado')
}
</script>
