<template>
  <section class="card recaudo" aria-labelledby="titulo-recaudo">
    <header class="recaudo__cabecera">
      <h2 id="titulo-recaudo" class="recaudo__titulo">
        Selección de Mecanismo de Recaudo
      </h2>
      <span class="recaudo__canal">
        <Icono nombre="candado" :size="12" />
        Canal Seguro ACH Colombia
      </span>
    </header>

    <div class="recaudo__canales" role="radiogroup" aria-label="Mecanismo de recaudo">
      <button
        v-for="canal in CANALES"
        :key="canal.id"
        type="button"
        class="canal-opcion"
        :class="{ 'canal-opcion--activo': pagoStore.canal === canal.id }"
        role="radio"
        :aria-checked="pagoStore.canal === canal.id"
        :disabled="pagoStore.procesando"
        @click="pagoStore.setCanal(canal.id)"
      >
        <span class="canal-opcion__icono" aria-hidden="true">
          <Icono :nombre="canal.icono" :size="16" />
        </span>
        <strong>{{ canal.titulo }}</strong>
        <span class="canal-opcion__detalle">{{ canal.detalle }}</span>
      </button>
    </div>

    <p class="recaudo__nota">
      <Icono nombre="candado" :size="12" />
      <span>
        {{ notaCanal }}
        <template v-if="total > 0">
          Monto: <strong>{{ formatearPesos(total) }} COP</strong>.
        </template>
      </span>
    </p>

    <!-- Comprobante -->
    <div v-if="pagoStore.comprobante" class="comprobante">
      <span class="comprobante__icono">
        <Icono nombre="check-circulo" :size="22" />
      </span>

      <h3 class="comprobante__titulo">{{ pagoStore.comprobante.titulo }}</h3>

      <p class="comprobante__estado">
        Estado: <strong>{{ pagoStore.comprobante.estado }}</strong>
        <template v-if="pagoStore.comprobante.metodo !== 'pse'">
          · la cuota se marcará como pagada cuando el banco confirme
        </template>
      </p>

      <dl class="comprobante__datos">
        <div>
          <dt>Referencia</dt>
          <dd>{{ pagoStore.comprobante.referencia }}</dd>
        </div>
        <div>
          <dt>Cuota</dt>
          <dd>{{ pagoStore.comprobante.cuota }}</dd>
        </div>
        <div>
          <dt>Valor</dt>
          <dd>{{ formatearPesos(pagoStore.comprobante.monto) }} COP</dd>
        </div>
        <div>
          <dt>Entidad</dt>
          <dd>{{ pagoStore.comprobante.entidad }}</dd>
        </div>
        <div>
          <dt>Fecha</dt>
          <dd>{{ pagoStore.comprobante.fecha }}</dd>
        </div>
      </dl>

      <div class="comprobante__acciones">
        <button
          class="btn btn--contorno btn--compacto"
          type="button"
          @click="pagoStore.descargarComprobante('PDF')"
        >
          <Icono nombre="descarga" :size="12" />
          Comprobante PDF
        </button>
        <button
          class="btn btn--contorno btn--compacto"
          type="button"
          @click="pagoStore.descargarComprobante('XML')"
        >
          <Icono nombre="archivo" :size="12" />
          XML
        </button>
        <button
          class="btn btn--fantasma btn--compacto"
          type="button"
          @click="pagoStore.nuevoPago()"
        >
          Realizar otro pago
        </button>
      </div>
    </div>

    <!-- Formulario -->
    <form v-else class="recaudo__form" novalidate @submit.prevent="solicitar">
      <!-- Banco (PSE y transferencia) -->
      <div v-if="pagoStore.canal !== 'corresponsal'" class="campo">
        <div class="campo__cabecera">
          <label class="campo__label" for="banco">
            Seleccione su Entidad Bancaria *
          </label>
          <span class="recaudo__habilitadas">
            {{ pagoStore.bancos.length }} entidades habilitadas
          </span>
        </div>

        <div class="campo__control">
          <Icono class="campo__icono" nombre="banco" :size="15" />
          <select id="banco" v-model="pagoStore.banco">
            <option value="" disabled>Haga clic para elegir su banco...</option>
            <option v-for="banco in pagoStore.bancos" :key="banco" :value="banco">
              {{ banco }}
            </option>
          </select>
          <Icono class="campo__icono" nombre="chevron" :size="14" />
        </div>
      </div>

      <!-- Cuenta origen (transferencia) -->
      <div v-if="pagoStore.canal === 'transferencia'" class="negocio__par">
        <div class="campo">
          <div class="campo__cabecera">
            <label class="campo__label" for="cuentaOrigen">
              Número de cuenta origen *
            </label>
            <span class="recaudo__habilitadas">Solo dígitos</span>
          </div>

          <div class="campo__control">
            <Icono class="campo__icono" nombre="credito" :size="15" />
            <input
              id="cuentaOrigen"
              v-model.trim="pagoStore.cuentaOrigen"
              class="campo__input"
              type="text"
              inputmode="numeric"
              placeholder="Ej. 045789123456"
              :aria-invalid="pagoStore.cuentaOrigen.length > 0 && pagoStore.cuentaOrigen.replace(/\\D/g, '').length < 8"
            />
          </div>
        </div>

        <div class="campo">
          <div class="campo__cabecera">
            <span class="campo__label">Tipo de cuenta</span>
          </div>

          <div class="campo__control">
            <select id="tipoCuenta" v-model="pagoStore.tipoCuenta" aria-label="Tipo de cuenta">
              <option value="ahorros">Ahorros</option>
              <option value="corriente">Corriente</option>
            </select>
            <Icono class="campo__icono" nombre="chevron" :size="14" />
          </div>
        </div>
      </div>

      <!-- Corresponsal -->
      <div v-if="pagoStore.canal === 'corresponsal'" class="negocio__par">
        <div class="campo">
          <div class="campo__cabecera">
            <label class="campo__label" for="cedula">Cédula del titular *</label>
            <span class="recaudo__habilitadas">Quien paga en efectivo</span>
          </div>

          <div class="campo__control">
            <Icono class="campo__icono" nombre="usuario" :size="15" />
            <input
              id="cedula"
              v-model.trim="pagoStore.cedula"
              class="campo__input"
              type="text"
              inputmode="numeric"
              placeholder="Ej. 1020304050"
            />
          </div>
        </div>

        <div class="campo">
          <div class="campo__cabecera">
            <span class="campo__label">Convenio</span>
          </div>

          <div class="campo__control">
            <Icono class="campo__icono" nombre="tienda" :size="15" />
            <input
              id="convenio"
              v-model="pagoStore.convenio"
              class="campo__input"
              type="text"
              readonly
            />
          </div>
        </div>
      </div>

      <!-- Titular (PSE y transferencia) -->
      <fieldset v-if="pagoStore.canal !== 'corresponsal'" class="recaudo__titular">
        <legend class="campo__label">
          Tipo de Titular registrado en el Banco
        </legend>

        <label
          class="titular"
          :class="{ 'titular--activo': pagoStore.tipoTitular === 'juridica' }"
        >
          <input v-model="pagoStore.tipoTitular" type="radio" value="juridica" />
          <span class="titular__marca" aria-hidden="true"></span>
          <span class="titular__texto">
            <strong>Persona Jurídica (NIT)</strong>
            <small>Representante Legal · NIT 901.458.210</small>
          </span>
        </label>

        <label
          class="titular"
          :class="{ 'titular--activo': pagoStore.tipoTitular === 'natural' }"
        >
          <input v-model="pagoStore.tipoTitular" type="radio" value="natural" />
          <span class="titular__marca" aria-hidden="true"></span>
          <span class="titular__texto">
            <strong>Persona Natural (C.C.)</strong>
            <small>Cédula de ciudadanía</small>
          </span>
        </label>
      </fieldset>

      <!-- Correo -->
      <div class="campo">
        <div class="campo__cabecera">
          <label class="campo__label" for="correo-pago">
            Correo de Facturación Electrónica y Notificación
          </label>
          <span class="recaudo__habilitadas">Comprobante Tributario</span>
        </div>

        <div class="campo__control">
          <Icono class="campo__icono" nombre="correo" :size="15" />
          <input
            id="correo-pago"
            v-model.trim="pagoStore.correo"
            class="campo__input"
            type="email"
            autocomplete="email"
            :aria-invalid="!pagoStore.correoValido"
          />
        </div>
      </div>

      <p class="recaudo__nota recaudo__nota--suave">
        {{ pieFormulario }}
      </p>

      <p v-if="pagoStore.error" class="campo__error" role="alert">
        <Icono nombre="alerta" :size="13" :grosor="2" />
        {{ pagoStore.error }}
      </p>

      <button
        class="btn btn--primario"
        type="submit"
        :disabled="pagoStore.procesando"
      >
        <template v-if="pagoStore.procesando">
          Procesando operación...
        </template>
        <template v-else>
          <Icono nombre="candado" :size="14" />
          {{ pagoStore.textoBoton }}
        </template>
      </button>

      <div class="recaudo__sellos">
        <span>
          <Icono nombre="candado" :size="11" />
          Cifrado Bancario SSL 256-bit
        </span>
        <span>
          <Icono nombre="escudo" :size="11" />
          Regulado por ACH Colombia S.A.
        </span>
        <span>
          <Icono nombre="escudo" :size="11" />
          Superintendencia Financiera
        </span>
      </div>
    </form>

    <ModalConfirmacion
      :abierto="pagoStore.confirmacion"
      :titulo="tituloConfirmacion"
      texto="Verifica los datos antes de continuar con el pago."
      :texto-confirmar="textoConfirmar"
      :cargando="pagoStore.procesando"
      @confirmar="confirmar"
      @cancelar="pagoStore.cancelarConfirmacion()"
    >
      <div>
        <dt>Cuota</dt>
        <dd>{{ pagoStore.cuota ? pagoStore.cuota.numero : '—' }}</dd>
      </div>
      <div>
        <dt>Valor</dt>
        <dd>{{ formatearPesos(total) }} COP</dd>
      </div>
      <div>
        <dt>Método</dt>
        <dd>{{ metodoConfirmacion }}</dd>
      </div>
      <div>
        <dt>Entidad</dt>
        <dd>{{ entidadConfirmacion }}</dd>
      </div>
    </ModalConfirmacion>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Icono from '@shared/components/Icono.vue'
import ModalConfirmacion from './ModalConfirmacion.vue'
import { CANALES, usePagoStore } from '@shared/stores/pagos'
import { formatearPesos } from '@shared/utils/formato'

const pagoStore = usePagoStore()

const total = computed(() => (pagoStore.cuota ? pagoStore.cuota.total : 0))

const notaCanal = computed(() => {
  if (pagoStore.canal === 'transferencia') {
    return 'Instrucción ACH: el dinero se debita de tu cuenta y llega a FinPyme en máximo 2 horas hábiles.'
  }

  if (pagoStore.canal === 'corresponsal') {
    return 'Paga en efectivo en cualquier corresponsal Bancolombia con la referencia que generes.'
  }

  return 'Conexión directa y encriptada con ACH Colombia (Red PSE). Se debitará en tiempo real.'
})

const pieFormulario = computed(() =>
  pagoStore.canal === 'corresponsal'
    ? 'La referencia vence en 24 horas. Conserva el comprobante para cualquier reclamo.'
    : 'El archivo XML con validación previa DIAN y PDF firmado se emitirá inmediatamente después de la operación.'
)

const tituloConfirmacion = computed(() => {
  if (pagoStore.canal === 'transferencia') return 'Confirmar instrucción de transferencia'
  if (pagoStore.canal === 'corresponsal') return 'Confirmar referencia de pago'
  return 'Confirmar débito PSE'
})

const textoConfirmar = computed(() => {
  if (pagoStore.canal === 'transferencia') return 'Generar instrucción'
  if (pagoStore.canal === 'corresponsal') return 'Generar referencia'
  return 'Confirmar débito'
})

const metodoConfirmacion = computed(() => {
  if (pagoStore.canal === 'transferencia') return 'Transferencia ACH'
  if (pagoStore.canal === 'corresponsal') return 'Corresponsal Bancolombia'
  return 'PSE Débito'
})

const entidadConfirmacion = computed(() => {
  if (pagoStore.canal === 'corresponsal') return 'Convenio 89201'
  return pagoStore.banco || 'Sin seleccionar'
})

const solicitar = () => {
  if (pagoStore.procesando) return
  pagoStore.solicitarConfirmacion()
}

const confirmar = async () => {
  await pagoStore.pagar()
}
</script>
