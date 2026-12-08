<template>
  <section class="card panel-asesora" aria-labelledby="titulo-asesora">
    <h2 id="titulo-asesora" class="panel-asesora__titulo">
      Mesa de Asignación Corporativa
    </h2>

    <div class="panel-asesora__perfil">
      <span class="lateral__avatar lateral__avatar--asesor" aria-hidden="true">
        {{ asesora.iniciales }}
      </span>
      <div>
        <strong>{{ asesora.nombre }}</strong>
        <span>{{ asesora.cargo }}</span>
      </div>
    </div>

    <ul class="panel-asesora__contacto">
      <li>
        <Icono nombre="correo" :size="12" />
        {{ asesora.correo }}
      </li>
      <li>
        <Icono nombre="telefono" :size="12" />
        {{ asesora.telefono }}
      </li>
      <li>
        <Icono nombre="mensaje" :size="12" />
        {{ asesora.whatsapp }}
      </li>
    </ul>

    <div class="panel-asesora__acciones">
      <button class="btn btn--contorno btn--compacto" type="button" @click="escribir">
        <Icono nombre="correo" :size="12" />
        Mensaje
      </button>
      <button class="btn btn--exito btn--compacto" type="button" @click="contactar">
        <Icono nombre="telefono" :size="12" />
        Contactar
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCreditoStore } from '@shared/stores/credito'

const creditoStore = useCreditoStore()
const asesora = computed(() => creditoStore.asesora)

const escribir = () => {
  creditoStore.mensaje = `Redactando mensaje para ${asesora.value.nombre}...`
}

const contactar = () => {
  creditoStore.mensaje = `Llamada programada con ${asesora.value.nombre}.`
}
</script>
