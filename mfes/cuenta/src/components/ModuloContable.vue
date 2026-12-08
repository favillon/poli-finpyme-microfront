<template>
  <section class="card modulo" aria-labelledby="titulo-contable">
    <header class="modulo__cabecera">
      <div>
        <h2 id="titulo-contable" class="modulo__titulo">
          Módulo Contable y Certificados
        </h2>
        <p class="modulo__subtitulo">
          Descarga directa de soportes para conciliación fiscal y DIAN
        </p>
      </div>

      <label class="selector">
        <span>Año fiscal</span>
        <span class="selector__control">
          <select v-model="anioFiscal">
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
          <Icono nombre="chevron" :size="13" />
        </span>
      </label>
    </header>

    <div class="tabla-contenedor">
      <table class="tabla">
        <thead>
          <tr>
            <th scope="col">Documento / Periodo</th>
            <th scope="col">Tipo</th>
            <th scope="col">Fecha de corte</th>
            <th scope="col" class="tabla__accion-col">Descargar</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="certificado in cuentaStore.certificados" :key="certificado.id">
            <td>
              <span
                class="doc-chip"
                :class="certificado.formato === 'PDF' ? 'doc-chip--pdf' : 'doc-chip--xls'"
                aria-hidden="true"
              >
                <Icono nombre="archivo" :size="13" />
              </span>
              <span class="tabla__documento">{{ certificado.documento }}</span>
            </td>
            <td class="tabla__secundario">{{ certificado.tipo }}</td>
            <td class="tabla__secundario">{{ certificado.fecha }}</td>
            <td class="tabla__accion-col">
              <button class="btn-doc" type="button" @click="descargar(certificado)">
                <Icono
                  :nombre="certificado.formato === 'Generar' ? 'flecha' : 'descarga'"
                  :size="13"
                />
                {{ etiquetaBoton(certificado) }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()
const anioFiscal = ref('2024')

const etiquetaBoton = (certificado) => {
  if (certificado.formato === 'XLSX') return 'Excel (CSV)'
  if (certificado.formato === 'Generar') {
    return certificado.generado ? 'Generado' : 'Generar'
  }
  return 'PDF'
}

const descargar = (certificado) => {
  if (certificado.formato === 'Generar') {
    certificado.generado = true
    cuentaStore.mensaje = `${certificado.documento}: certificado generado para el año fiscal ${anioFiscal.value}.`
    return
  }

  cuentaStore.descargarCertificado(certificado)
}
</script>
