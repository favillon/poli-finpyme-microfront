<template>
  <div class="card tarjeta-lateral">
    <h3 class="tarjeta-lateral__titulo">
      <span class="icono-circulo">
        <Icono nombre="escudo" :size="15" />
      </span>
      <span>
        Seguridad de nivel financiero
      </span>
    </h3>

    <p class="texto-lateral">
      Cumplimiento Circular Básica Jurídica de la Superintendencia Financiera
      de Colombia. Tus datos se cifran en tránsito y en reposo.
    </p>
  </div>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
</script>
