<template>
  <figure class="card tarjeta-lateral testimonio">
    <div class="testimonio__cabecera">
      <span class="avatar" aria-hidden="true">BR</span>
      <figcaption>
        <div class="testimonio__nombre">Beatriz Restrepo</div>
        <div class="testimonio__cargo">
          Confitería Alborada S.A.S. · Medellín
        </div>
      </figcaption>
    </div>

    <blockquote class="testimonio__cita">
      “El registro tomó menos de 5 minutos. Con solo el RUT y datos del
      representante obtuvimos COP $45.000.000 para compra de materia prima
      en temporada alta.”
    </blockquote>

    <div class="testimonio__datos">
      <span>
        <Icono nombre="check-circulo" :size="13" />
        Desembolso en 18h
      </span>
      <span>Monto: <strong>COP $45M</strong></span>
    </div>
  </figure>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
</script>

<style scoped>
.testimonio {
  margin: 0;
}

.testimonio .testimonio__datos svg {
  color: var(--teal-600);
  vertical-align: -2px;
}
</style>
