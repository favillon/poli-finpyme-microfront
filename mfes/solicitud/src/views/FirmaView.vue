<template>
  <div class="credito">
    <CabeceraSolicitud :paso="4" titulo="Paso 4: Confirmación y Firma" />

    <div class="credito__grid">
      <div class="credito__columna">
        <section class="card panel-paso" aria-labelledby="titulo-resumen">
          <h2 id="titulo-resumen" class="panel-paso__titulo">
            Resumen de la solicitud
          </h2>

          <dl class="firma__resumen">
            <div>
              <dt>Actividad económica</dt>
              <dd>{{ negocio.actividad }}</dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>{{ negocio.ciudad }}</dd>
            </div>
            <div>
              <dt>Ventas mensuales</dt>
              <dd>{{ formatearPesos(negocio.ventasMensuales) }}</dd>
            </div>
            <div>
              <dt>Margen mensual</dt>
              <dd>{{ formatearPesos(margen) }}</dd>
            </div>
            <div>
              <dt>Monto solicitado</dt>
              <dd>{{ formatearPesos(borrador.monto) }}</dd>
            </div>
            <div>
              <dt>Plazo</dt>
              <dd>{{ borrador.plazo }} meses</dd>
            </div>
            <div>
              <dt>Destino</dt>
              <dd>{{ destino }}</dd>
            </div>
            <div>
              <dt>Documentos</dt>
              <dd>{{ documentosCargados }} de {{ documentosRequeridos }} cargados</dd>
            </div>
          </dl>
        </section>

        <section class="card panel-paso" aria-labelledby="titulo-firma">
          <h2 id="titulo-firma" class="panel-paso__titulo">
            Declaración y firma digital
          </h2>

          <label class="firma__declaracion">
            <input
              id="aceptaFirma"
              v-model="formulario.acepta"
              type="checkbox"
              :aria-invalid="!formulario.acepta && intentado"
              @change="intentado = true"
            />
            <span>
              Declaro que la información es veraz y autorizo la consulta en
              centrales de riesgo. Acepto el pagaré y las condiciones del
              crédito, incluida la tasa del
              <strong>{{ formatearPorcentaje(tasaMensual, 1) }} M.V.</strong>
            </span>
          </label>

          <CampoFormulario
            id="nombreFirma"
            label="Escribe tu nombre completo como firma electrónica"
            requerido
            icono="usuario"
            :error="errores.nombre"
          >
            <input
              id="nombreFirma"
              v-model.trim="formulario.nombre"
              class="campo__input"
              type="text"
              autocomplete="name"
              placeholder="Carlos Mendoza Villamil"
              :aria-invalid="!!errores.nombre"
            />
          </CampoFormulario>

          <div class="firma__trazo" aria-hidden="true">
            <span class="firma__linea"></span>
            <em>{{ formulario.nombre || 'Firma electrónica' }}</em>
          </div>

          <p v-if="errores.acepta" class="campo__error" role="alert">
            <Icono nombre="alerta" :size="13" :grosor="2" />
            {{ errores.acepta }}
          </p>
        </section>
      </div>

      <aside class="card panel-paso firma__lateral" aria-labelledby="titulo-financiero">
        <h2 id="titulo-financiero" class="panel-paso__titulo">
          Resumen financiero
        </h2>

        <template v-if="proyeccion">
          <div class="firma__cuota">
            <span class="etiqueta-mini">Cuota mensual estimada</span>
            <strong>{{ formatearPesos(proyeccion.cuota) }} COP</strong>
            <small>
              {{ proyeccion.plazo }} cuotas · Tasa
              {{ formatearPorcentaje(tasaMensual, 1) }} M.V.
            </small>
          </div>

          <dl class="firma__desglose">
            <div>
              <dt>Capital</dt>
              <dd>{{ formatearPesos(proyeccion.abonoCapital) }}</dd>
            </div>
            <div>
              <dt>Intereses</dt>
              <dd>{{ formatearPesos(proyeccion.interes) }}</dd>
            </div>
            <div>
              <dt>FODAGPY</dt>
              <dd>{{ formatearPesos(proyeccion.fodagpy) }}</dd>
            </div>
            <div class="firma__desglose-total">
              <dt>Total a pagar</dt>
              <dd>{{ formatearPesos(proyeccion.total) }}</dd>
            </div>
          </dl>

          <p class="firma__letra">
            <Icono nombre="escudo" :size="12" />
            Sin costos de estudio ni seguros obligatorios.
          </p>
        </template>
      </aside>
    </div>

    <BarraWizard
      anterior="/solicitud/documentos"
      texto-anterior="Volver a Documentación"
      ayuda="Paso 4 de 4 · Última confirmación"
      texto-siguiente="Firmar y radicar solicitud"
      :deshabilitado="!valido"
      @avanzar="firmar"
    />
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import CabeceraSolicitud from '@/components/CabeceraSolicitud.vue'
import CampoFormulario from '@shared/components/CampoFormulario.vue'
import BarraWizard from '@/components/BarraWizard.vue'
import Icono from '@shared/components/Icono.vue'
import { useSolicitudStore } from '@shared/stores/solicitud'
import { formatearPesos, formatearPorcentaje } from '@shared/utils/formato'

const router = useRouter()
const solicitudStore = useSolicitudStore()

solicitudStore.pasoActual = 4

const formulario = reactive({ ...solicitudStore.firma })
const intentado = ref(false)

const negocio = computed(() => solicitudStore.negocio)
const borrador = computed(() => solicitudStore.borrador)
const destino = computed(() => solicitudStore.destinoActual.titulo)
const proyeccion = computed(() => solicitudStore.proyeccion)
const tasaMensual = computed(() => solicitudStore.tasaMensual)
const documentosCargados = computed(() => solicitudStore.documentosCargados)
const documentosRequeridos = computed(() => solicitudStore.documentosRequeridos)

const margen = computed(
  () => negocio.value.ventasMensuales - negocio.value.costosMensuales
)

const errores = computed(() => ({
  nombre:
    formulario.nombre.trim().length >= 5
      ? ''
      : 'Escribe tu nombre completo para firmar',
  acepta:
    formulario.acepta || !intentado.value
      ? ''
      : 'Debes aceptar las condiciones para radicar la solicitud'
}))

const valido = computed(
  () => formulario.acepta && formulario.nombre.trim().length >= 5
)

const firmar = () => {
  intentado.value = true

  if (!valido.value) return

  solicitudStore.guardarFirma({
    acepta: formulario.acepta,
    nombre: formulario.nombre
  })
  solicitudStore.enviarSolicitud()

  router.push('/solicitud/estado')
}
</script>
