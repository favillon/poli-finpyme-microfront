<template>
  <section class="encabezado-empresa" aria-label="Datos de la empresa">
    <div class="encabezado-empresa__id">
      <span class="encabezado-empresa__logo" aria-hidden="true">
        <Icono nombre="tienda" :size="18" />
      </span>

      <div>
        <h1 class="encabezado-empresa__nombre">
          {{ cuentaStore.empresa.nombre }}
        </h1>

        <p class="encabezado-empresa__meta">
          <span>NIT {{ cuentaStore.empresa.nit }}</span>
          <span class="pastilla pastilla--ok">
            <Icono nombre="check" :size="11" :grosor="3" />
            Verificada
          </span>
          <span class="pastilla pastilla--neutra">
            {{ cuentaStore.empresa.decreto }}
          </span>
        </p>
      </div>
    </div>

    <div class="encabezado-empresa__atencion">
      <span class="encabezado-empresa__atencion-icono">
        <Icono nombre="soporte" :size="16" />
      </span>
      <div>
        <p class="etiqueta-mini">Línea de atención directa</p>
        <strong class="encabezado-empresa__telefono">
          {{ cuentaStore.empresa.lineaAtencion }}
        </strong>
      </div>
    </div>
  </section>
</template>

<script setup>
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()
</script>
