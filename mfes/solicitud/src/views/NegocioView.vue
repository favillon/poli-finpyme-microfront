<template>
  <div class="credito">
    <CabeceraSolicitud :paso="1" titulo="Paso 1: Perfil del Negocio" />

    <div class="credito__grid">
      <div class="credito__columna">
        <section class="card panel-paso" aria-labelledby="titulo-negocio">
          <h2 id="titulo-negocio" class="panel-paso__titulo">
            Información del negocio
          </h2>
          <p class="panel-paso__texto">
            Estos datos vienen de tu registro y se validan contra Cámara de
            Comercio y DIAN.
          </p>

          <div class="negocio__par">
            <CampoFormulario id="actividad" label="Actividad económica" requerido>
              <select id="actividad" v-model="formulario.actividad">
                <option v-for="actividad in ACTIVIDADES" :key="actividad">
                  {{ actividad }}
                </option>
              </select>
              <Icono class="campo__icono" nombre="chevron" :size="14" />
            </CampoFormulario>

            <CampoFormulario id="ciudad" label="Ciudad principal" requerido>
              <select id="ciudad" v-model="formulario.ciudad">
                <option v-for="ciudad in CIUDADES" :key="ciudad">
                  {{ ciudad }}
                </option>
              </select>
              <Icono class="campo__icono" nombre="chevron" :size="14" />
            </CampoFormulario>
          </div>

          <div class="negocio__par">
            <CampoFormulario
              id="direccion"
              label="Dirección comercial"
              requerido
              icono="tienda"
              :error="errores.direccion"
            >
              <input
                id="direccion"
                v-model.trim="formulario.direccion"
                class="campo__input"
                type="text"
                autocomplete="street-address"
                :aria-invalid="!!errores.direccion"
              />
            </CampoFormulario>

            <CampoFormulario
              id="anioInicio"
              label="Año de constitución"
              requerido
              icono="calendario"
              :error="errores.anio"
            >
              <input
                id="anioInicio"
                v-model.number="formulario.anioInicio"
                class="campo__input"
                type="number"
                min="1990"
                :max="anioActual"
                :aria-invalid="!!errores.anio"
              />
            </CampoFormulario>
          </div>
        </section>

        <section class="card panel-paso" aria-labelledby="titulo-indicadores">
          <h2 id="titulo-indicadores" class="panel-paso__titulo">
            Indicadores operativos
          </h2>
          <p class="panel-paso__texto">
            Promedio de los últimos 3 meses según tus extractos bancarios.
          </p>

          <div class="negocio__par">
            <CampoFormulario
              id="ventas"
              label="Ventas mensuales promedio"
              requerido
              :error="errores.ventas"
            >
              <span class="campo__prefijo">COP</span>
              <input
                id="ventas"
                :value="formatearMiles(formulario.ventasMensuales)"
                class="campo__input"
                type="text"
                inputmode="numeric"
                :aria-invalid="!!errores.ventas"
                @input="alEditarMonto('ventasMensuales', $event)"
              />
            </CampoFormulario>

            <CampoFormulario
              id="costos"
              label="Costos y gastos mensuales"
              requerido
              :error="errores.costos"
            >
              <span class="campo__prefijo">COP</span>
              <input
                id="costos"
                :value="formatearMiles(formulario.costosMensuales)"
                class="campo__input"
                type="text"
                inputmode="numeric"
                :aria-invalid="!!errores.costos"
                @input="alEditarMonto('costosMensuales', $event)"
              />
            </CampoFormulario>
          </div>

          <CampoFormulario
            id="empleados"
            label="Empleados en nómina"
            requerido
            icono="personas"
            :error="errores.empleados"
          >
            <input
              id="empleados"
              v-model.number="formulario.empleados"
              class="campo__input"
              type="number"
              min="1"
              max="500"
              :aria-invalid="!!errores.empleados"
            />
          </CampoFormulario>

          <div class="negocio__resumen">
            <div>
              <span class="etiqueta-mini">Margen mensual estimado</span>
              <strong>{{ formatearPesos(margen) }} COP</strong>
            </div>
            <span class="pastilla pastilla--ok">
              {{ margenPorcentaje }}% del ingreso
            </span>
          </div>
        </section>
      </div>

      <aside class="card panel-paso negocio__lateral" aria-labelledby="titulo-porque">
        <h2 id="titulo-porque" class="panel-paso__titulo">¿Por qué pedimos esto?</h2>

        <ul class="negocio__lista">
          <li v-for="razon in RAZONES" :key="razon.titulo">
            <Icono :nombre="razon.icono" :size="14" />
            <div>
              <strong>{{ razon.titulo }}</strong>
              <p>{{ razon.texto }}</p>
            </div>
          </li>
        </ul>
      </aside>
    </div>

    <BarraWizard
      anterior="/inicio"
      texto-anterior="Volver al resumen"
      ayuda="Paso 1 de 4 · Perfil del negocio"
      texto-siguiente="Continuar a Monto y Plazo"
      :deshabilitado="!valido"
      @avanzar="continuar"
    />
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import CabeceraSolicitud from '@/components/CabeceraSolicitud.vue'
import CampoFormulario from '@shared/components/CampoFormulario.vue'
import BarraWizard from '@/components/BarraWizard.vue'
import Icono from '@shared/components/Icono.vue'
import { useSolicitudStore } from '@shared/stores/solicitud'
import { formatearMiles, formatearPesos, parsearMiles } from '@shared/utils/formato'

const router = useRouter()
const solicitudStore = useSolicitudStore()

solicitudStore.pasoActual = 1

const formulario = reactive({ ...solicitudStore.negocio })

const anioActual = new Date().getFullYear()

const ACTIVIDADES = [
  'Comercio al por menor',
  'Comercio al por mayor',
  'Servicios profesionales',
  'Manufactura',
  'Agroindustria',
  'Transporte y logística',
  'Alimentos y bebidas'
]

const CIUDADES = [
  'Bogotá D.C.',
  'Medellín',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Pereira',
  'Cartagena'
]

const RAZONES = [
  {
    icono: 'grafico',
    titulo: 'Capacidad de pago',
    texto:
      'El margen operativo define cuánto puede asumir tu empresa sin afectar la nómina.'
  },
  {
    icono: 'escudo',
    titulo: 'Clasificación Decreto 957',
    texto:
      'Ingresos por actividad económica determinan el tamaño de la empresa y la tasa.'
  },
  {
    icono: 'reloj',
    titulo: 'Antigüedad',
    texto:
      'Con más de 2 años operando el análisis de riesgo es automático y más rápido.'
  }
]

const margen = computed(
  () => formulario.ventasMensuales - formulario.costosMensuales
)

const margenPorcentaje = computed(() =>
  formulario.ventasMensuales > 0
    ? Math.round((margen.value / formulario.ventasMensuales) * 1000) / 10
    : 0
)

const errores = computed(() => ({
  direccion:
    formulario.direccion.trim().length > 4
      ? ''
      : 'Ingresa la dirección comercial (mínimo 5 caracteres)',
  anio:
    formulario.anioInicio >= 1990 && formulario.anioInicio <= anioActual
      ? ''
      : `El año debe estar entre 1990 y ${anioActual}`,
  ventas:
    formulario.ventasMensuales > 0
      ? ''
      : 'Ingresa las ventas mensuales',
  costos:
    formulario.costosMensuales > 0 ? '' : 'Ingresa los costos mensuales',
  empleados:
    formulario.empleados >= 1 ? '' : 'Registra al menos un empleado'
}))

const valido = computed(
  () =>
    Object.values(errores.value).every((mensaje) => !mensaje) &&
    formulario.ventasMensuales > formulario.costosMensuales
)

const alEditarMonto = (campo, evento) => {
  formulario[campo] = parsearMiles(evento.target.value)
  evento.target.value = formatearMiles(formulario[campo])
}

const continuar = () => {
  if (!valido.value) return

  solicitudStore.guardarNegocio({ ...formulario })
  solicitudStore.pasoActual = 2
  router.push('/solicitud/monto')
}
</script>
