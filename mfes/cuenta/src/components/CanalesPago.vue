<template>
  <div class="columna-lateral">
    <section class="card modulo" aria-labelledby="titulo-canales">
      <h2 id="titulo-canales" class="modulo__titulo">Canales de Pago Habilitados</h2>

      <ul class="canales">
        <li v-for="canal in cuentaStore.canales" :key="canal.id">
          <button class="canal" type="button" @click="abrir(canal)">
            <span class="canal__icono" aria-hidden="true">
              <Icono :nombre="canal.icono" :size="15" />
            </span>
            <span class="canal__texto">
              <strong>{{ canal.nombre }}</strong>
              <span>{{ canal.detalle }}</span>
            </span>
            <Icono nombre="chevron-derecha" :size="14" class="canal__flecha" />
          </button>
        </li>
      </ul>
    </section>

    <section class="card modulo modulo--regulatorio" aria-labelledby="titulo-regulatorio">
      <h2 id="titulo-regulatorio" class="modulo__titulo modulo__titulo--con-icono">
        <span class="icono-circulo">
          <Icono nombre="escudo" :size="15" />
        </span>
        Repositorio Regulatorio
      </h2>

      <p class="texto-lateral">
        FinPyme Colombia S.A.S. Está habilitado por la Superintendencia de
        Sociedades y registrado en los entes de control del Ministerio de
        Comercio, Industria y Turismo. Opera bajo lineamientos de la Ley 1581 de
        2012 con custodia Deceval.
      </p>
    </section>
  </div>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()

const abrir = (canal) => {
  cuentaStore.mensaje = `Canal ${canal.nombre}: la pasarela de pago no está conectada en esta demo.`
}
</script>
