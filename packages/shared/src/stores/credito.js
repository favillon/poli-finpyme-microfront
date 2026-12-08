// dominios/credito/store.js

import { defineStore } from 'pinia'
import { descargarCsv, descargarPdf, fechaArchivo } from '../utils/descargas'
import { formatearPesos } from '../utils/formato'

const MESES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic'
]

const formatearFecha = (fecha) =>
  `${fecha.getDate()} ${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`

/**
 * Genera la tabla de amortización con capital fijo por tramo:
 * cuotas 1-4 amortizan $800.000 y las 8 restantes $850.000, de modo que
 * el total sea exactamente el monto original ($10.000.000).
 */
const generarTabla = ({ montoOriginal, cuotasPagadas, tasaMensual, totalCuotas }) => {
  const filas = []
  let saldo = montoOriginal

  for (let numero = 1; numero <= totalCuotas; numero++) {
    const capital = numero <= 4 ? 800000 : 850000
    const interes = Math.round(saldo * (tasaMensual / 100))
    const fodagpy = Math.round(saldo * 0.0015)

    filas.push({
      numero,
      fecha: formatearFecha(new Date(2025, 5 + numero - 1, 28)),
      capital,
      interes,
      fodagpy,
      total: capital + interes + fodagpy,
      saldo,
      estado:
        numero <= cuotasPagadas
          ? 'pagada'
          : numero === cuotasPagadas + 1
            ? 'pendiente'
            : 'proyectada'
    })

    saldo -= capital
  }

  return filas
}

export const useCreditoStore = defineStore('credito', {
  state: () => ({
    credito: {
      codigo: 'CR-7829',
      linea: 'Capital de Trabajo',
      estado: 'Al Día',
      montoOriginal: 10000000,
      cuotasPagadas: 4,
      totalCuotas: 12,
      tasaMensual: 1.8,
      desembolso: '28 May 2025',
      vencimiento: '28 May 2026',
      declaracionAlDia: true,
      diasRestantes: 5
    },

    solicitud: {
      radicado: 'FP-2024-892',
      estado: 'En Curso',
      linea: 'Expansión Local',
      monto: 15000000,
      cupoSolicitado: 25000000,
      pasos: [
        {
          titulo: 'Radicación y Validación DIAN',
          detalle: 'RUT y Extractos financieros validados · 23 Oct 2024',
          estado: 'hecho'
        },
        {
          titulo: 'Pre-aprobación Scoring Motor',
          detalle: 'Validado en el Buró de crédito · 23 Oct 2024',
          estado: 'hecho'
        },
        {
          titulo: 'Comité de Crédito & Cupo FODAGPY',
          detalle:
            'Asignación de cupo mensual con base en facturación proyectada · Oct 2024',
          estado: 'activo'
        },
        {
          titulo: 'Firma Pagaré Digital & Desembolso',
          detalle:
            'Giro directo vía ACH a cuenta de Ferretería El Progreso S.A.S.',
          estado: 'pendiente'
        }
      ]
    },

    asesora: {
      nombre: 'Valentina Ospina R.',
      cargo: 'Especialista Senior de Crédito PyME',
      iniciales: 'VR',
      correo: 'valentina.ospina@finpyme.com',
      telefono: 'PBX: 601 745 9800 Ext. 4120',
      whatsapp: 'Línea WhatsApp FinPyme: +57 320 445 1120'
    },

    certificado: {
      expedido: false,
      fecha: null
    },

    historial: [
      {
        codigo: 'CR-6512',
        linea: 'Capital de Trabajo',
        monto: 8000000,
        plazo: 12,
        desembolso: '12 Ene 2024',
        vencimiento: '12 Ene 2025',
        estado: 'Pagado',
        tasaMensual: 1.9
      },
      {
        codigo: 'CR-4890',
        linea: 'Compra de Inventario',
        monto: 5000000,
        plazo: 6,
        desembolso: '03 Jun 2023',
        vencimiento: '03 Dic 2023',
        estado: 'Pagado',
        tasaMensual: 2
      }
    ],

    mensaje: null
  }),

  getters: {
    tabla: (state) =>
      generarTabla({
        montoOriginal: state.credito.montoOriginal,
        cuotasPagadas: state.credito.cuotasPagadas,
        tasaMensual: state.credito.tasaMensual,
        totalCuotas: state.credito.totalCuotas
      }),

    proximaCuota() {
      return this.tabla.find((fila) => fila.estado === 'pendiente') ?? null
    },

    saldoCapital() {
      return this.tabla
        .filter((fila) => fila.estado !== 'pagada')
        .reduce((total, fila) => total + fila.capital, 0)
    },

    amortizadoTotal() {
      return this.tabla
        .filter((fila) => fila.estado === 'pagada')
        .reduce((total, fila) => total + fila.capital, 0)
    },

    porcentajeAvance() {
      return Math.round((this.amortizadoTotal / this.credito.montoOriginal) * 100)
    },

    cuotasRestantes() {
      return this.credito.totalCuotas - this.credito.cuotasPagadas
    },

    // Tasa efectiva anual equivalente a la tasa mensual vencida.
    tea() {
      return (Math.pow(1 + this.credito.tasaMensual / 100, 12) - 1) * 100
    }
  },

  actions: {
    pagarCuota() {
      const cuota = this.proximaCuota

      if (!cuota) {
        this.mensaje = 'No hay cuotas pendientes de pago.'
        return false
      }

      this.credito.cuotasPagadas += 1
      this.mensaje = `Cuota ${cuota.numero} pagada por $${cuota.total.toLocaleString('es-CO')}.`

      if (this.credito.cuotasPagadas === this.credito.totalCuotas) {
        this.credito.estado = 'Pagada'
        this.mensaje = 'Crédito pagado en su totalidad. ¡Felicitaciones!'
      }

      return true
    },

    exportar(formato) {
      const filas = this.tabla.map((fila) => [
        fila.numero,
        fila.fecha,
        fila.capital,
        fila.interes,
        fila.fodagpy,
        fila.total,
        fila.estado
      ])

      if (formato === 'PDF') {
        descargarPdf(`plan-oficial-${fechaArchivo()}`, 'Plan Oficial de Pagos', [
          {
            texto: `Crédito ${this.credito.codigo} · ${this.credito.linea}`,
            negrita: true,
            tamano: 11
          },
          { texto: `Monto original: ${formatearPesos(this.credito.montoOriginal)}` },
          { texto: `Tasa: ${this.credito.tasaMensual}% M.V.` },
          { texto: `Saldo capital: ${formatearPesos(this.saldoCapital)}` },
          { texto: '' },
          {
            texto: 'Cuota  Vencimiento   Capital       Interés      FODAGPY     Total',
            negrita: true,
            tamano: 8.5
          },
          ...this.tabla.map((fila) => ({
            texto: `${String(fila.numero).padStart(2, '0')}    ${fila.fecha.padEnd(
              12
            )} ${formatearPesos(fila.capital).padStart(11)} ${formatearPesos(
              fila.interes
            ).padStart(10)} ${formatearPesos(fila.fodagpy).padStart(9)} ${formatearPesos(
              fila.total
            ).padStart(11)}`,
            tamano: 8
          }))
        ])

        this.mensaje = 'Plan oficial de pagos descargado en PDF.'
        return
      }

      descargarCsv(`amortizacion-${fechaArchivo()}`, [
        ['Cuota', 'Vencimiento', 'Capital', 'Interes', 'FODAGPY', 'Total', 'Estado'],
        ...filas
      ])

      this.mensaje = 'Tabla de amortización descargada en CSV (compatible con Excel).'
    },

    generarCertificado() {
      this.certificado.expedido = true
      this.certificado.fecha = new Date().toLocaleDateString('es-CO')

      descargarPdf(`certificado-saldo-${fechaArchivo()}`, 'Certificado de Saldo e Intereses', [
        { texto: 'FinPyme Colombia S.A.S', negrita: true, tamano: 11 },
        { texto: 'NIT 901.428.115-3' },
        { texto: '' },
        { texto: `Crédito: ${this.credito.codigo}` },
        { texto: `Línea: ${this.credito.linea}` },
        { texto: `Monto original: ${formatearPesos(this.credito.montoOriginal)}` },
        { texto: `Saldo capital: ${formatearPesos(this.saldoCapital)}` },
        { texto: `Amortizado: ${formatearPesos(this.amortizadoTotal)}` },
        { texto: `Cuotas pagadas: ${this.credito.cuotasPagadas} de ${this.credito.totalCuotas}` },
        { texto: '' },
        {
          texto: `Emitido el ${new Date().toLocaleString('es-CO')}`,
          tamano: 9
        },
        { texto: 'Documento de demostración sin validez tributaria.', tamano: 8.5 }
      ])

      this.mensaje = 'Certificado de saldo e intereses expedido y descargado.'
    },

    verDocumentos() {
      this.mensaje =
        'Los documentos aportados (RUT, estados de cuenta) no se listan en esta demo.'
    },

    eliminarMensaje() {
      this.mensaje = null
    }
  }
})
