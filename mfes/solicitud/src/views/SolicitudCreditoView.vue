<template>
  <div class="credito">
    <CabeceraSolicitud
      :paso="2"
      titulo="Paso 2: Monto y Plazo del Microcrédito"
    />

    <div class="credito__grid">
      <div class="credito__columna">
        <!-- Monto -->
        <section class="card panel-paso" aria-labelledby="titulo-monto">
          <h2 id="titulo-monto" class="panel-paso__titulo">
            ¿Cuánto capital de trabajo necesitas?
          </h2>
          <p class="panel-paso__texto">
            Selecciona el monto preaprobado según el historial de flujo de caja
            de tu empresa en FinPyme.
          </p>

          <div class="opciones-monto">
            <button
              v-for="monto in solicitudStore.montosSugeridos"
              :key="monto"
              type="button"
              class="opcion"
              :class="{ 'opcion--activo': solicitudStore.borrador.monto === monto }"
              :aria-pressed="solicitudStore.borrador.monto === monto"
              @click="solicitudStore.setMonto(monto)"
            >
              ${{ formatearMiles(monto) }}
            </button>
          </div>

          <p class="panel-paso__ayuda">
            O ingresa otro monto específico (Min. ${{
              formatearMiles(solicitudStore.montoMin)
            }} · Max. ${{ formatearMiles(solicitudStore.montoMax) }}):
          </p>

          <div class="monto-libre">
            <label
              class="monto-campo"
              :class="{ 'monto-campo--error': !solicitudStore.montoValido }"
            >
              <span>COP $</span>
              <input
                :value="formatearMiles(solicitudStore.borrador.monto)"
                type="text"
                inputmode="numeric"
                aria-label="Monto solicitado en pesos"
                :aria-invalid="!solicitudStore.montoValido"
                @input="alEscribirMonto"
              />
            </label>

            <span class="cupo">
              <Icono nombre="info" :size="12" />
              Cupo disponible
            </span>
          </div>

          <p v-if="!solicitudStore.montoValido" class="campo__error" role="alert">
            <Icono nombre="alerta" :size="13" :grosor="2" />
            El monto debe estar entre ${{ formatearMiles(solicitudStore.montoMin) }}
            y ${{ formatearMiles(solicitudStore.montoMax) }}.
          </p>
        </section>

        <!-- Plazo -->
        <section class="card panel-paso" aria-labelledby="titulo-plazo">
          <h2 id="titulo-plazo" class="panel-paso__titulo">
            Plazo para amortización
          </h2>
          <p class="panel-paso__texto">
            Elige el periodo en cuotas mensuales fijas que mejor se adapte a tu
            flujo de caja.
          </p>

          <div class="opciones-plazo">
            <button
              v-for="plazo in solicitudStore.plazos"
              :key="plazo"
              type="button"
              class="opcion"
              :class="{ 'opcion--activo': solicitudStore.borrador.plazo === plazo }"
              :aria-pressed="solicitudStore.borrador.plazo === plazo"
              @click="solicitudStore.setPlazo(plazo)"
            >
              {{ plazo }} meses
            </button>
          </div>
        </section>

        <!-- Destino -->
        <section class="card panel-paso" aria-labelledby="titulo-destino">
          <header class="panel-paso__cabecera">
            <div>
              <h2 id="titulo-destino" class="panel-paso__titulo">
                Destino de la inversión
              </h2>
              <p class="panel-paso__texto">
                Cumplimiento normativo para la categorización de cartera ·
                Decreto 957
              </p>
            </div>

            <span class="pastilla pastilla--neutra">
              <Icono nombre="check-circulo" :size="11" />
              Dec. 957
            </span>
          </header>

          <div class="destinos">
            <button
              v-for="destino in solicitudStore.destinos"
              :key="destino.id"
              type="button"
              class="destino"
              :class="{
                'destino--activo': solicitudStore.borrador.destino === destino.id
              }"
              :aria-pressed="solicitudStore.borrador.destino === destino.id"
              @click="solicitudStore.setDestino(destino.id)"
            >
              <span class="destino__icono" aria-hidden="true">
                <Icono :nombre="destino.icono" :size="15" />
              </span>

              <span class="destino__texto">
                <strong>{{ destino.titulo }}</strong>
                <small>{{ destino.detalle }}</small>
              </span>

              <span
                v-if="solicitudStore.borrador.destino === destino.id"
                class="destino__check"
                aria-hidden="true"
              >
                <Icono nombre="check" :size="9" :grosor="3.4" />
              </span>
            </button>
          </div>
        </section>
      </div>

      <ProyeccionCuota />
    </div>

    <BarraWizard
      anterior="/solicitud/negocio"
      texto-anterior="Volver a Negocio"
      ayuda="Paso 2 de 4 · Monto y Plazo"
      texto-siguiente="Continuar a Documentación"
      :deshabilitado="!solicitudStore.montoValido"
      @avanzar="continuar"
    />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useSolicitudStore } from '@shared/stores/solicitud'
import Icono from '@shared/components/Icono.vue'
import CabeceraSolicitud from '@/components/CabeceraSolicitud.vue'
import BarraWizard from '@/components/BarraWizard.vue'
import ProyeccionCuota from '@/components/ProyeccionCuota.vue'
import { formatearMiles, parsearMiles } from '@shared/utils/formato'

const router = useRouter()
const solicitudStore = useSolicitudStore()

solicitudStore.pasoActual = 2

const alEscribirMonto = (evento) => {
  solicitudStore.setMonto(parsearMiles(evento.target.value))
  evento.target.value = formatearMiles(solicitudStore.borrador.monto)
}

const continuar = () => {
  if (!solicitudStore.montoValido) return

  solicitudStore.pasoActual = 3
  router.push('/solicitud/documentos')
}
</script>
