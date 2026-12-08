<template>
  <footer class="footer" id="soporte">
    <div class="contenedor footer__contenido">
      <span>
        © {{ anio }} FinPyme Colombia S.A. Vigilado Superintendencia Financiera de
        Colombia.
      </span>

      <span class="footer__seguridad">
        <Icono nombre="candado" :size="13" />
        Transacción Segura
        <span aria-hidden="true">·</span>
        NIT: 901.428.115-3
      </span>
    </div>
  </footer>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'

const anio = new Date().getFullYear()
</script>
