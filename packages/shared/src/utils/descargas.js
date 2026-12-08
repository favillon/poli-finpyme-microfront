/*
Descargas reales generadas en el navegador, sin backend ni dependencias.
CSV y XML son directos; el PDF se construye con un generador mínimo PDF 1.4.
*/

const MAPA_CARACTERES = {
  '·': '-',
  '—': '-',
  '–': '-',
  '“': '"',
  '”': '"',
  '‘': "'",
  '’': "'",
  '…': '...',
  '✓': 'OK'
}

const limpiarTexto = (valor) =>
  String(valor ?? '')
    .replace(/[·—–“”‘’…✓]/g, (caracter) => MAPA_CARACTERES[caracter])
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '')

const escaparPdf = (texto) =>
  limpiarTexto(texto)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')

export function descargarArchivo(nombre, contenido, tipo) {
  const blob = new Blob([contenido], { type: tipo })
  const url = URL.createObjectURL(blob)
  const enlace = document.createElement('a')

  enlace.href = url
  enlace.download = nombre
  enlace.rel = 'noopener'
  document.body.appendChild(enlace)
  enlace.click()
  enlace.remove()

  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/**
 * Genera un PDF de una página a partir de una lista de líneas.
 * Cada línea: { texto, tamano?, negrita?, salto? }
 */
export function generarPdf(titulo, lineas = []) {
  const contenido = []
  let y = 790

  if (titulo) {
    contenido.push(
      `BT /F2 16 Tf 50 ${y} Td (${escaparPdf(titulo)}) Tj ET`
    )
    y -= 30
  }

  for (const linea of lineas) {
    if (y < 45) break

    y -= linea.salto ?? 0

    const tamano = linea.tamano ?? 10.5
    const fuente = linea.negrita ? '/F2' : '/F1'

    contenido.push(
      `BT ${fuente} ${tamano} Tf 50 ${y} Td (${escaparPdf(linea.texto)}) Tj ET`
    )

    y -= tamano + 5
  }

  const stream = contenido.join('\n')

  const objetos = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = []

  objetos.forEach((objeto, indice) => {
    offsets.push(pdf.length)
    pdf += `${indice + 1} 0 obj\n${objeto}\nendobj\n`
  })

  const inicioXref = pdf.length

  pdf += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n`
  offsets.forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
  })
  pdf += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R >>\nstartxref\n${inicioXref}\n%%EOF`

  return pdf
}

export function descargarPdf(nombre, titulo, lineas) {
  descargarArchivo(`${nombre}.pdf`, generarPdf(titulo, lineas), 'application/pdf')
}

export function descargarCsv(nombre, filas) {
  const contenido = filas
    .map((fila) =>
      fila
        .map((celda) => {
          const texto = String(celda ?? '')
          return /[",;\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto
        })
        .join(';')
    )
    .join('\n')

  descargarArchivo(
    `${nombre}.csv`,
    `\ufeff${contenido}`,
    'text/csv;charset=utf-8'
  )
}

export function descargarXml(nombre, contenido) {
  descargarArchivo(
    `${nombre}.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n${contenido}`,
    'application/xml'
  )
}

export const fechaArchivo = () =>
  new Date().toISOString().slice(0, 10).replace(/-/g, '')
