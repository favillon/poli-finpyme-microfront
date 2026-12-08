// dominios/cuenta/store.js

import { defineStore } from 'pinia'
import { useCreditoStore } from './credito'
import { descargarCsv, descargarPdf, fechaArchivo } from '../utils/descargas'

export const useCuentaStore = defineStore('cuenta', {
  state: () => ({
    usuario: {
      nombre: 'Carlos Mendoza',
      cargo: 'Representante Legal',
      correo: 'gerencia@ferreteriaelprogreso.co',
      celular: '3001234567',
      iniciales: 'CM'
    },

    empresa: {
      nombre: 'Ferretería El Progreso S.A.S',
      nit: '901.458.210-4',
      verificada: true,
      decreto: 'Decreto 957 de 2019',
      lineaAtencion: '01 8000 942 300',
      direccion: 'Calle 45 # 12-08',
      ciudad: 'Bogotá D.C.',
      actividad: 'Comercio al por menor de ferretería',
      constitucion: '12 Mar 2019'
    },

    preferencias: {
      email: true,
      sms: true,
      whatsapp: false
    },

    perfilActualizado: null,

    cupo: {
      monto: 15000000,
      tasaMes: 1.81,
      estado: 'Inmediato',
      nota: 'Vence: Sin vigencia por buen comportamiento crediticio.',
      desembolso: 'Desembolsos en menos de 24 horas hábiles'
    },

    documentos: [
      {
        id: 'rut',
        nombre: 'RUT DIAN actualizado',
        tipo: 'Tributario',
        fecha: '15 Oct 2024',
        estado: 'Aprobado'
      },
      {
        id: 'camara',
        nombre: 'Certificado de Cámara de Comercio',
        tipo: 'Legal',
        fecha: '02 Oct 2024',
        estado: 'Aprobado'
      },
      {
        id: 'eeff',
        nombre: 'Estados financieros 2025',
        tipo: 'Contable',
        fecha: '20 Sep 2025',
        estado: 'Aprobado'
      },
      {
        id: 'bancaria',
        nombre: 'Certificación bancaria',
        tipo: 'Financiero',
        fecha: '—',
        estado: 'Pendiente'
      }
    ],

    certificados: [
      {
        id: 'extracto-sep',
        documento: 'Extracto Mensual · Septiembre 2024',
        tipo: 'Extracto de Cuenta',
        fecha: '30 Sep 2024',
        formato: 'PDF'
      },
      {
        id: 'amortizacion',
        documento: 'Plan de Amortización',
        tipo: 'Amortización',
        fecha: 'Vigente',
        formato: 'XLSX'
      },
      {
        id: 'retencion-2023',
        documento: 'Certificado Tributario · Retención en la Fuente',
        tipo: 'Fiscal / Impuestos',
        fecha: '31 Dic 2023',
        formato: 'PDF'
      },
      {
        id: 'saldo-dia',
        documento: 'Certificado de Saldo al Día',
        tipo: 'Comercial',
        fecha: 'Hoy (Automático)',
        formato: 'Generar',
        generado: false
      }
    ],

    canales: [
      {
        id: 'pse',
        nombre: 'Botón PSE Empresarial',
        detalle: 'Acreditación Inmediata',
        icono: 'banco'
      },
      {
        id: 'bancolombia',
        nombre: 'Convenio Corresponsal Bancolombia',
        detalle: 'Convenio No. 89201',
        icono: 'credito'
      },
      {
        id: 'ach',
        nombre: 'Transferencia ACH / PSE Interbancario',
        detalle: 'Certificar desde',
        icono: 'transferir'
      }
    ],

    simulacion: null,
    mensaje: null,
    error: null,

    notificaciones: [
      {
        id: 'n1',
        titulo: 'Pago aplicado',
        texto: 'Cuota 4 acreditada por PSE.',
        fecha: '28 Sep 2025',
        leida: false
      },
      {
        id: 'n2',
        titulo: 'Solicitud en análisis',
        texto: 'El comité revisa la documentación radicada.',
        fecha: '23 Oct 2024',
        leida: false
      },
      {
        id: 'n3',
        titulo: 'Certificado disponible',
        texto: 'Tu certificado tributario anual fue generado.',
        fecha: '15 Oct 2024',
        leida: true
      }
    ]
  }),

  getters: {
    noLeidas: (state) =>
      state.notificaciones.filter((notificacion) => !notificacion.leida).length,

    cuotaSimulada: (state) => {
      if (!state.simulacion) return null

      const interes = state.simulacion.monto * (state.cupo.tasaMes / 100)
      return Math.round(interes + state.simulacion.monto / state.simulacion.plazo)
    }
  },

  actions: {
    simularDesembolso(monto = this.cupo.monto, plazo = 24) {
      this.simulacion = { monto, plazo }
      this.mensaje = `Simulación lista para ${plazo} meses.`
    },

    cerrarSimulacion() {
      this.simulacion = null
    },

    descargarCertificado(certificado) {
      if (certificado.formato === 'XLSX') {
        const creditoStore = useCreditoStore()

        descargarCsv(`plan-amortizacion-${fechaArchivo()}`, [
          ['Cuota', 'Vencimiento', 'Capital', 'Interes', 'FODAGPY', 'Total', 'Estado'],
          ...creditoStore.tabla.map((fila) => [
            fila.numero,
            fila.fecha,
            fila.capital,
            fila.interes,
            fila.fodagpy,
            fila.total,
            fila.estado
          ])
        ])

        this.mensaje =
          'Plan de amortización descargado en CSV (compatible con Excel).'
        return
      }

      descargarPdf(`certificado-${certificado.id}-${fechaArchivo()}`, certificado.documento, [
        { texto: 'FinPyme Colombia S.A.S', negrita: true, tamano: 12 },
        { texto: `NIT 901.428.115-3 · Vigilado Superintendencia Financiera` },
        { texto: '' },
        { texto: `Empresa: ${this.empresa.nombre}` },
        { texto: `NIT: ${this.empresa.nit}` },
        { texto: `Tipo: ${certificado.tipo}` },
        { texto: `Fecha de corte: ${certificado.fecha}` },
        { texto: '' },
        { texto: 'Documento generado en la demo académica.', tamano: 9 },
        {
          texto: `Emitido: ${new Date().toLocaleString('es-CO')}`,
          tamano: 9
        }
      ])

      this.mensaje = `PDF generado: ${certificado.documento}.`
    },

    descargarDocumento(documento) {
      if (documento.estado !== 'Aprobado') {
        this.mensaje = `${documento.nombre} aún está en revisión.`
        return
      }

      descargarPdf(`documento-${documento.id}-${fechaArchivo()}`, documento.nombre, [
        { texto: 'Expediente digital FinPyme', negrita: true, tamano: 12 },
        { texto: '' },
        { texto: `Empresa: ${this.empresa.nombre}` },
        { texto: `NIT: ${this.empresa.nit}` },
        { texto: `Tipo de documento: ${documento.tipo}` },
        { texto: `Estado: ${documento.estado}` },
        { texto: `Fecha: ${documento.fecha}` },
        { texto: '' },
        { texto: 'Copia de demostración sin validez legal.', tamano: 9 }
      ])

      this.mensaje = `Documento descargado: ${documento.nombre}.`
    },

    descargarExpediente() {
      const aprobados = this.documentos.filter(
        (documento) => documento.estado === 'Aprobado'
      )

      descargarPdf(`expediente-${fechaArchivo()}`, 'Expediente completo', [
        { texto: 'FinPyme Colombia S.A.S', negrita: true, tamano: 12 },
        { texto: `Empresa: ${this.empresa.nombre}` },
        { texto: `NIT: ${this.empresa.nit}` },
        { texto: `Representante: ${this.usuario.nombre}` },
        { texto: '' },
        { texto: 'Documentos incluidos:', negrita: true },
        ...aprobados.map((documento) => ({
          texto: `- ${documento.nombre} (${documento.fecha})`,
          tamano: 9
        })),
        { texto: '' },
        {
          texto: 'Los documentos se firman digitalmente al generarse.',
          tamano: 8.5
        }
      ])

      this.mensaje = `Expediente descargado con ${aprobados.length} documentos aprobados.`
    },

    notificar(titulo, texto) {
      this.notificaciones.unshift({
        id: `n-${Date.now()}`,
        titulo,
        texto,
        fecha: new Date().toLocaleDateString('es-CO'),
        leida: false
      })
    },

    actualizarPerfil(datos) {
      const iniciales = (nombre) =>
        nombre
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((parte) => parte[0] ?? '')
          .join('')
          .toUpperCase()

      this.usuario = {
        ...this.usuario,
        ...datos.usuario,
        iniciales: iniciales(datos.usuario.nombre ?? this.usuario.nombre)
      }

      this.empresa = { ...this.empresa, ...datos.empresa }

      if (datos.preferencias) {
        this.preferencias = { ...this.preferencias, ...datos.preferencias }
      }

      this.perfilActualizado = new Date().toLocaleString('es-CO')
      this.mensaje = 'Perfil actualizado correctamente.'
    },

    marcarNotificacionesLeidas() {
      this.notificaciones.forEach((notificacion) => {
        notificacion.leida = true
      })
    },

    eliminarMensaje() {
      this.mensaje = null
    }
  }
})
