const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
})

export const formatearPesos = (valor) =>
  pesos.format(valor).replace(/\s/g, '')

export const formatearPorcentaje = (valor, decimales = 2) =>
  `${valor.toFixed(decimales).replace('.', ',')}%`

export const formatearMiles = (valor) =>
  Number(valor || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })

export const parsearMiles = (texto) =>
  Number(String(texto).replace(/[^\d]/g, '')) || 0
