<template>
  <div class="credito">
    <CabeceraSolicitud :paso="3" titulo="Paso 3: Documentación de Soporte" />

    <div class="credito__grid">
      <div class="credito__columna">
        <section class="card panel-paso" aria-labelledby="titulo-documentos">
          <header class="panel-paso__cabecera">
            <div>
              <h2 id="titulo-documentos" class="panel-paso__titulo">
                Documentos requeridos
              </h2>
              <p class="panel-paso__texto">
                Anexa los soportes que validan tu operación. El análisis se
                reanuda automáticamente al completarlos.
              </p>
            </div>

            <span
              class="pastilla"
              :class="documentosCompletos ? 'pastilla--ok' : 'pastilla--alerta'"
            >
              {{ documentosCargados }} de {{ documentosRequeridos }}
            </span>
          </header>

          <ul class="documentos-lista">
            <li
              v-for="documento in documentos"
              :key="documento.id"
              class="documento-item"
              :class="{ 'documento-item--cargado': documento.archivo }"
            >
              <span class="documento-item__icono" aria-hidden="true">
                <Icono
                  :nombre="documento.archivo ? 'check-circulo' : 'archivo'"
                  :size="16"
                />
              </span>

              <div class="documento-item__texto">
                <strong>
                  {{ documento.nombre }}
                  <span v-if="!documento.requerido" class="documento-item__opcional">
                    Opcional
                  </span>
                </strong>
                <p v-if="documento.archivo">
                  {{ documento.archivo }} · {{ documento.tamano }}
                </p>
                <p v-else>
                  {{ documento.detalle || 'PDF o imagen hasta 10 MB' }}
                </p>
              </div>

              <button
                v-if="!documento.archivo"
                class="btn-doc"
                type="button"
                @click="solicitudStore.adjuntarDocumento(documento.id)"
              >
                <Icono nombre="descarga" :size="12" />
                Adjuntar
              </button>

              <button
                v-else
                class="btn-doc"
                type="button"
                @click="solicitudStore.quitarDocumento(documento.id)"
              >
                Quitar
              </button>
            </li>
          </ul>

          <p v-if="!documentosCompletos" class="campo__error" role="status">
            <Icono nombre="alerta" :size="13" :grosor="2" />
            Faltan {{ documentosRequeridos - documentosCargados }} documento(s)
            obligatorio(s) para continuar.
          </p>
        </section>
      </div>

      <aside class="card panel-paso negocio__lateral" aria-labelledby="titulo-validacion">
        <h2 id="titulo-validacion" class="panel-paso__titulo">
          Validación automática
        </h2>

        <ul class="negocio__lista">
          <li v-for="item in VALIDACIONES" :key="item.titulo">
            <Icono :nombre="item.icono" :size="14" />
            <div>
              <strong>{{ item.titulo }}</strong>
              <p>{{ item.texto }}</p>
            </div>
          </li>
        </ul>

        <p class="documentos-aviso">
          Los archivos se cifran con AES-256 y se eliminan del servidor 90 días
          después de cerrar la solicitud.
        </p>
      </aside>
    </div>

    <BarraWizard
      anterior="/solicitud/monto"
      texto-anterior="Volver a Monto y Plazo"
      ayuda="Paso 3 de 4 · Documentación"
      texto-siguiente="Continuar a Confirmación"
      :deshabilitado="!documentosCompletos"
      @avanzar="continuar"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CabeceraSolicitud from '@/components/CabeceraSolicitud.vue'
import BarraWizard from '@/components/BarraWizard.vue'
import Icono from '@shared/components/Icono.vue'
import { useSolicitudStore } from '@shared/stores/solicitud'

const router = useRouter()
const solicitudStore = useSolicitudStore()

solicitudStore.pasoActual = 3

const documentos = computed(() => solicitudStore.documentos)
const documentosCargados = computed(() => solicitudStore.documentosCargados)
const documentosRequeridos = computed(() => solicitudStore.documentosRequeridos)
const documentosCompletos = computed(() => solicitudStore.documentosCompletos)

const VALIDACIONES = [
  {
    icono: 'escudo',
    titulo: 'RUT contra DIAN',
    texto: 'Se confirma que la actividad económica coincide con la declarada.'
  },
  {
    icono: 'archivo',
    titulo: 'Cámara de Comercio',
    texto: 'Se valida el representante legal y la vigencia del certificado.'
  },
  {
    icono: 'banco',
    titulo: 'Extractos bancarios',
    texto: 'Se cruzan los ingresos con los indicadores del paso 1.'
  }
]

const continuar = () => {
  if (!documentosCompletos.value) return

  solicitudStore.pasoActual = 4
  router.push('/solicitud/firma')
}
</script>
