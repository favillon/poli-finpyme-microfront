// API pública del paquete compartido entre Shell y microfrontends.

export { bus } from './bus.js'

export { useSesionStore } from './stores/sesion.js'
export { useEmpresaStore } from './stores/empresa.js'
export { useCreditoStore } from './stores/credito.js'
export { usePagoStore, BANCOS, CANALES } from './stores/pagos.js'
export { useSolicitudStore } from './stores/solicitud.js'
export { useCuentaStore } from './stores/cuenta.js'
export { persistenciaDemo } from './stores/persistencia.js'

export { formatearPesos, formatearMiles, parsearMiles, formatearPorcentaje } from './utils/formato.js'
export { descargarCsv, descargarPdf, descargarXml, fechaArchivo } from './utils/descargas.js'

export { useInactividad } from './composables/useInactividad.js'
export { useValidacionLogin } from './composables/useValidacionLogin.js'
export { useValidacionRegistro, requisitosPassword } from './composables/useValidacionRegistro.js'
