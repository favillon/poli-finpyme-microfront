// Este Store controla todo el ciclo de vida de una solicitud de microcrédito.

// dominios/solicitud/store.js

import { defineStore } from 'pinia'

const DESTINOS = [
  {
    id: 'inventario',
    titulo: 'Compra de Inventario',
    detalle: 'Insumos de alta rotación para temporada',
    icono: 'caja'
  },
  {
    id: 'maquinaria',
    titulo: 'Maquinaria o Equipos',
    detalle: 'Herramientas y tecnología operativa',
    icono: 'maquinaria'
  },
  {
    id: 'nomina',
    titulo: 'Capital Nómina / Operativo',
    detalle: 'Salarios, prestaciones y proveedores',
    icono: 'personas'
  },
  {
    id: 'local',
    titulo: 'Adecuación de Local',
    detalle: 'Remodelación, vitrinas y bodegaje',
    icono: 'tienda'
  }
]

const DOCUMENTOS = [
  {
    id: 'rut',
    nombre: 'RUT DIAN actualizado',
    requerido: true,
    archivo: null,
    tamano: null
  },
  {
    id: 'camara',
    nombre: 'Certificado de Cámara de Comercio',
    detalle: 'Expedido hace menos de 30 días',
    requerido: true,
    archivo: null,
    tamano: null
  },
  {
    id: 'extractos',
    nombre: 'Extractos bancarios de los últimos 3 meses',
    requerido: true,
    archivo: null,
    tamano: null
  },
  {
    id: 'cedula',
    nombre: 'Cédula del representante legal',
    requerido: true,
    archivo: null,
    tamano: null
  },
  {
    id: 'eeff',
    nombre: 'Estados financieros firmados',
    detalle: 'Solo si tu empresa lleva contabilidad formal',
    requerido: false,
    archivo: null,
    tamano: null
  }
]

export const useSolicitudStore = defineStore('solicitud', {
  state: () => ({
    pasoActual: 1,

    negocio: {
      actividad: 'Comercio al por menor',
      ciudad: 'Bogotá D.C.',
      direccion: 'Calle 45 # 12-08',
      ventasMensuales: 48000000,
      costosMensuales: 31500000,
      empleados: 8,
      anioInicio: 2019
    },

    borrador: {
      monto: 15000000,
      plazo: 12,
      destino: 'inventario'
    },

    documentos: DOCUMENTOS,

    firma: {
      acepta: false,
      nombre: ''
    },

    estado: 'Borrador',
    simulacion: null,
    cargando: false,
    guardado: 'hace 1 min',

    tasaMensual: 1.8,
    montoMin: 2000000,
    montoMax: 25000000,
    montosSugeridos: [5000000, 8000000, 12000000, 15000000],
    plazos: [6, 12, 18, 24],
    destinos: DESTINOS,

    // Solicitud visible en el resumen de la cuenta y en el portafolio.
    tramite: {
      id: 'FT-2024-892',
      estado: 'En trámite',
      monto: 15000000,
      plazo: '24 Meses',
      destino: 'Capital de Trabajo (Inventario)',
      radicado: '23 Oct 2024, 10:30 AM',
      nota: 'El comité de crédito está leyendo la declaración de renta y extractos bancarios de los últimos 3 meses. No requerirá levantamiento de conformación.',
      asesor: {
        nombre: 'Andrés Ramírez Gómez',
        cargo: 'Director de Negocios Nacionales'
      },
      pasos: [
        { titulo: 'Radicación', detalle: 'Completado · 2 Oct', estado: 'hecho' },
        {
          titulo: 'Validación Fiscal',
          detalle: 'RUT & CC Verificadas',
          estado: 'hecho'
        },
        {
          titulo: 'Análisis de Riesgo',
          detalle: 'En curso · Et. 4-6 hrs',
          estado: 'activo'
        },
        {
          titulo: 'Firma Digital',
          detalle: 'Pagaré Documento',
          estado: 'pendiente'
        },
        { titulo: 'Desembolso', detalle: '5 Días Hábiles', estado: 'pendiente' }
      ]
    }
  }),

  getters: {
    montoValido: (state) =>
      state.borrador.monto >= state.montoMin &&
      state.borrador.monto <= state.montoMax,

    destinoActual: (state) =>
      state.destinos.find((destino) => destino.id === state.borrador.destino) ??
      state.destinos[0],

    margenMensual: (state) =>
      state.negocio.ventasMensuales - state.negocio.costosMensuales,

    margenPorcentaje: (state) =>
      state.negocio.ventasMensuales > 0
        ? Math.round(
            ((state.negocio.ventasMensuales - state.negocio.costosMensuales) /
              state.negocio.ventasMensuales) *
              1000
          ) / 10
        : 0,

    negocioValido: (state) =>
      state.negocio.actividad.trim().length > 0 &&
      state.negocio.ciudad.trim().length > 0 &&
      state.negocio.direccion.trim().length > 4 &&
      state.negocio.ventasMensuales > 0 &&
      state.negocio.costosMensuales > 0 &&
      state.negocio.ventasMensuales > state.negocio.costosMensuales &&
      state.negocio.empleados >= 1 &&
      state.negocio.anioInicio >= 1990 &&
      state.negocio.anioInicio <= new Date().getFullYear(),

    documentosRequeridos: (state) =>
      state.documentos.filter((documento) => documento.requerido).length,

    documentosCargados: (state) =>
      state.documentos.filter(
        (documento) => documento.requerido && documento.archivo
      ).length,

    documentosCompletos() {
      return this.documentosCargados === this.documentosRequeridos
    },

    firmaValida: (state) =>
      state.firma.acepta && state.firma.nombre.trim().length >= 5,

    // Proyección de la cuota con sistema francés + FODAGPY.
    proyeccion: (state) => {
      const monto = Number(state.borrador.monto) || 0
      const plazo = Number(state.borrador.plazo) || 12
      const i = state.tasaMensual / 100

      if (monto <= 0) return null

      const cuotaBase = (monto * i) / (1 - Math.pow(1 + i, -plazo))
      const interes = Math.round(monto * i)
      const fodagpy = Math.round(monto * 0.0015)
      const cuota = Math.round(cuotaBase) + fodagpy
      const capital = Math.round(cuotaBase) - interes

      const porcentaje = (valor) => Math.round((valor / cuota) * 1000) / 10

      return {
        monto,
        plazo,
        cuota,
        abonoCapital: capital,
        interes,
        fodagpy,
        estudio: 0,
        total: cuota * plazo,
        segmentos: [
          { etiqueta: 'Capital', valor: capital, porcentaje: porcentaje(capital) },
          { etiqueta: 'Interés', valor: interes, porcentaje: porcentaje(interes) },
          { etiqueta: 'FODAGPY', valor: fodagpy, porcentaje: porcentaje(fodagpy) }
        ]
      }
    }
  },

  actions: {
    guardarPaso(datos) {
      this.borrador = {
        ...this.borrador,
        ...datos
      }
      this.guardado = 'hace unos segundos'
    },

    guardarNegocio(datos) {
      this.negocio = { ...this.negocio, ...datos }
      this.guardado = 'hace unos segundos'
    },

    guardarFirma(datos) {
      this.firma = { ...this.firma, ...datos }
      this.guardado = 'hace unos segundos'
    },

    setMonto(monto) {
      this.borrador.monto = Math.round(Number(monto) || 0)
      this.guardado = 'hace unos segundos'
    },

    setPlazo(plazo) {
      this.borrador.plazo = Number(plazo)
      this.guardado = 'hace unos segundos'
    },

    setDestino(destino) {
      this.borrador.destino = destino
      this.guardado = 'hace unos segundos'
    },

    adjuntarDocumento(id) {
      const documento = this.documentos.find((item) => item.id === id)
      if (!documento) return

      documento.archivo = `${id}.pdf`
      documento.tamano = `${(0.8 + Math.random() * 2.4).toFixed(1)} MB`
      this.guardado = 'hace unos segundos'
    },

    quitarDocumento(id) {
      const documento = this.documentos.find((item) => item.id === id)
      if (!documento) return

      documento.archivo = null
      documento.tamano = null
    },

    enviarSolicitud() {
      this.estado = 'Enviada'
      this.pasoActual = 4

      // La misma solicitud alimenta el resumen de la cuenta.
      this.tramite.estado = 'En radicación'
      this.tramite.monto = this.borrador.monto
      this.tramite.plazo = `${this.borrador.plazo} Meses`
      this.tramite.destino = this.destinoActual.titulo
      this.tramite.radicado = `Hoy · ${new Date().toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit'
      })}`
      this.tramite.pasos.forEach((paso, indice) => {
        paso.estado = indice === 0 ? 'activo' : 'pendiente'
      })
    }
  }
})
