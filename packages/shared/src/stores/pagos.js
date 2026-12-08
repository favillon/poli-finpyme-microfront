// dominios/pagos/store.js

import { defineStore } from 'pinia'
import { useCreditoStore } from './credito'
import { bus } from '../bus.js'
import {
  descargarPdf,
  descargarXml,
  fechaArchivo
} from '../utils/descargas'
import { formatearPesos } from '../utils/formato'

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const BANCOS = [
  'Bancolombia',
  'Banco de Bogotá',
  'Davivienda',
  'BBVA Colombia',
  'Banco Popular',
  'Scotiabank Colpatria',
  'Banco de Occidente',
  'Banco Caja Social',
  'Banco Agrario',
  'Banco AV Villas',
  'Itaú',
  'Banco Falabella',
  'Nu Colombia',
  'Lulo Bank'
]

export const CANALES = [
  {
    id: 'pse',
    titulo: '1. PSE Débito',
    detalle: 'Débito automático desde tu cuenta bancaria',
    icono: 'banco'
  },
  {
    id: 'transferencia',
    titulo: '2. Transferencia',
    detalle: 'SPEI / SWIFT · Redes de Pagos · ACH',
    icono: 'transferir'
  },
  {
    id: 'corresponsal',
    titulo: '3. Corresponsal',
    detalle: 'Efectivo en corresponsal Bancolombia',
    icono: 'tienda'
  }
]

const TITULOS_COMPROBANTE = {
  pse: 'Débito aplicado correctamente',
  transferencia: 'Instrucción de transferencia generada',
  corresponsal: 'Referencia de pago generada'
}

const ESTADOS_COMPROBANTE = {
  pse: 'Aprobado',
  transferencia: 'En proceso ACH',
  corresponsal: 'Pendiente de pago'
}

export const usePagoStore = defineStore('pago', {
  state: () => ({
    canal: 'pse',

    // PSE
    banco: '',

    // Transferencia
    cuentaOrigen: '',
    tipoCuenta: 'ahorros',

    // Corresponsal
    convenio: '89201',
    cedula: '',

    tipoTitular: 'juridica',
    correo: 'contactabilidad@ferreteriaelprogreso.co',

    certificadoAnual: { descargado: false },
    comprobante: null,
    confirmacion: false,
    procesando: false,
    error: null,
    mensaje: null
  }),

  getters: {
    bancos: () => BANCOS,

    cuota() {
      return useCreditoStore().proximaCuota
    },

    totalPagadas() {
      return useCreditoStore().tabla.filter((fila) => fila.estado === 'pagada')
        .length
    },

    historial() {
      return useCreditoStore()
        .tabla.filter((fila) => fila.estado === 'pagada')
        .slice(-3)
        .reverse()
        .map((fila) => ({
          numero: fila.numero,
          monto: fila.total,
          fecha: fila.fecha,
          referencia: `PSE-8642${fila.numero}`,
          estado: 'Aprobado'
        }))
    },

    correoValido: (state) =>
      /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(state.correo.trim()),

    puedePagar() {
      if (!this.cuota) return false

      if (this.canal === 'corresponsal') {
        return this.cedula.replace(/\D/g, '').length >= 6 && this.correoValido
      }

      if (this.canal === 'transferencia') {
        return (
          Boolean(this.banco) &&
          this.cuentaOrigen.replace(/\D/g, '').length >= 8 &&
          this.correoValido
        )
      }

      return Boolean(this.banco) && this.correoValido
    },

    textoBoton() {
      const total = this.cuota ? formatearPesos(this.cuota.total) : ''

      if (this.canal === 'transferencia') {
        return `Generar instrucción ACH por ${total} COP`
      }

      if (this.canal === 'corresponsal') {
        return `Generar referencia por ${total} COP`
      }

      return `Pagar ${total} COP con PSE`
    }
  },

  actions: {
    setCanal(canal) {
      this.canal = canal
      this.error = null
      this.confirmacion = false
    },

    solicitarConfirmacion() {
      if (!this.cuota) {
        this.error = 'No hay cuotas pendientes de pago.'
        return false
      }

      if (!this.puedePagar) {
        this.error = this.mensajeValidacion()
        return false
      }

      this.error = null
      this.confirmacion = true
      return true
    },

    cancelarConfirmacion() {
      this.confirmacion = false
    },

    mensajeValidacion() {
      if (this.canal === 'corresponsal') {
        return 'Ingresa la cédula del titular para generar la referencia.'
      }

      if (!this.banco) {
        return 'Selecciona la entidad bancaria para continuar.'
      }

      if (this.canal === 'transferencia' && this.cuentaOrigen.replace(/\D/g, '').length < 8) {
        return 'Ingresa un número de cuenta válido (mínimo 8 dígitos).'
      }

      if (!this.correoValido) {
        return 'El correo de facturación no es válido.'
      }

      return 'Revisa los datos para continuar.'
    },

    async pagar() {
      if (!this.puedePagar) {
        this.error = this.mensajeValidacion()
        return false
      }

      const credito = useCreditoStore()
      const cuota = credito.proximaCuota

      try {
        this.procesando = true
        this.error = null
        await esperar(1200)

        // Solo PSE aplica el pago de inmediato; ACH y corresponsal generan
        // instrucción y quedan pendientes de confirmación bancaria.
        if (this.canal === 'pse') credito.pagarCuota()

        this.comprobante = {
          referencia:
            this.canal === 'corresponsal'
              ? `REF-${Date.now().toString().slice(-6)}`
              : this.canal === 'transferencia'
                ? `ACH-${Date.now().toString().slice(-6)}`
                : `PSE-${Date.now().toString().slice(-6)}`,
          metodo: this.canal,
          titulo: TITULOS_COMPROBANTE[this.canal],
          estado: ESTADOS_COMPROBANTE[this.canal],
          monto: cuota.total,
          cuota: cuota.numero,
          entidad:
            this.canal === 'corresponsal'
              ? 'Corresponsal Bancolombia'
              : this.banco,
          fecha: new Date().toLocaleString('es-CO')
        }

        // Comunicación entre microfrontends: el dominio de pagos no conoce
        // al de cuenta; solo publica un evento en el bus compartido.
        bus.emit('finpyme:pago-realizado', {
          titulo: TITULOS_COMPROBANTE[this.canal],
          texto: `${formatearPesos(cuota.total)} · cuota ${cuota.numero} · ${this.canal.toUpperCase()}`
        })

        this.confirmacion = false
        return true
      } catch (error) {
        this.error = error.message
        return false
      } finally {
        this.procesando = false
      }
    },

    descargarComprobante(formato) {
      if (!this.comprobante) return

      const { referencia, monto, cuota, entidad, fecha, metodo, estado } =
        this.comprobante

      if (formato === 'XML') {
        descargarXml(`comprobante-${referencia}-${fechaArchivo()}`, `<ComprobantePago>
  <Referencia>${referencia}</Referencia>
  <Metodo>${metodo.toUpperCase()}</Metodo>
  <Estado>${estado}</Estado>
  <Valor>${monto}</Valor>
  <Cuota>${cuota}</Cuota>
  <Entidad>${entidad}</Entidad>
  <Fecha>${fecha}</Fecha>
  <Emisor>FinPyme Colombia S.A.S - NIT 901.428.115-3</Emisor>
</ComprobantePago>`)
        this.mensaje = `XML generado: ${referencia}.xml`
        return
      }

      descargarPdf(`comprobante-${referencia}-${fechaArchivo()}`, 'Comprobante de pago', [
        { texto: 'FinPyme Colombia S.A.S', negrita: true, tamano: 12 },
        { texto: 'NIT 901.428.115-3' },
        { texto: '' },
        { texto: `Referencia: ${referencia}` },
        { texto: `Método: ${metodo.toUpperCase()}` },
        { texto: `Estado: ${estado}` },
        { texto: `Cuota: ${cuota}` },
        { texto: `Valor: ${formatearPesos(monto)} COP` },
        { texto: `Entidad: ${entidad}` },
        { texto: `Fecha: ${fecha}` },
        { texto: '' },
        { texto: 'Documento de demostración sin validez tributaria.', tamano: 8.5 }
      ])

      this.mensaje = `PDF generado: ${referencia}.pdf`
    },

    descargarCertificadoAnual() {
      const credito = useCreditoStore()
      const pagadas = credito.tabla.filter((fila) => fila.estado === 'pagada')
      const totalPagado = pagadas.reduce((total, fila) => total + fila.total, 0)
      const intereses = pagadas.reduce((total, fila) => total + fila.interes, 0)

      descargarPdf(`extracto-anual-${fechaArchivo()}`, 'Extracto Consolidado Anual', [
        { texto: 'FinPyme Colombia S.A.S', negrita: true, tamano: 12 },
        { texto: 'NIT 901.428.115-3' },
        { texto: '' },
        { texto: `Crédito: ${credito.credito.codigo}` },
        { texto: `Cuotas pagadas en el año: ${pagadas.length}` },
        { texto: `Total pagado: ${formatearPesos(totalPagado)}` },
        { texto: `Intereses pagados: ${formatearPesos(intereses)}` },
        { texto: '' },
        { texto: 'Detalle:', negrita: true },
        ...pagadas.map((fila) => ({
          texto: `Cuota ${fila.numero} · ${fila.fecha} · ${formatearPesos(fila.total)}`,
          tamano: 9
        })),
        { texto: '' },
        { texto: 'Cumple exigencias Art. 115 del Estatuto Tributario.', tamano: 8.5 }
      ])

      this.certificadoAnual.descargado = true
      this.mensaje = 'Extracto consolidado anual descargado en PDF.'
    },

    nuevoPago() {
      this.comprobante = null
      this.confirmacion = false
      this.error = null
    },

    eliminarMensaje() {
      this.mensaje = null
    }
  }
})
