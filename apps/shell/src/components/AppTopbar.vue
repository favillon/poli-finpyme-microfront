<template>
  <header class="topbar">
    <div class="contenedor topbar__contenido">
      <RouterLink to="/" class="marca" aria-label="FinPyme Colombia, ir al inicio">
        <span class="marca__simbolo" aria-hidden="true">F</span>
        <span class="marca__texto">
          <span class="marca__nombre">FinPyme</span>
          <span class="marca__pais">COLOMBIA</span>
        </span>
      </RouterLink>

      <div class="topbar__chips">
        <span class="chip">
          <Icono nombre="candado" :size="14" />
          Cifrado SSL Bancario 256-bit
        </span>
        <a class="chip" href="#soporte">
          <Icono nombre="soporte" :size="14" />
          Soporte Institucional
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
</script>
