import { computed, reactive } from 'vue'

const TEXTO = {
  nombreRepresentante:
    'Escribe el nombre completo del representante (mínimo 3 caracteres).',
  tipoDocumento: 'Selecciona el tipo de documento.',
  numeroDocumento: 'Solo dígitos, entre 6 y 12, sin puntos ni guiones.',
  nit: 'Usa el formato 900.123.456-7.',
  razonSocial:
    'Escribe la razón social tal como figura en Cámara de Comercio.',
  email: 'Escribe un correo válido, por ejemplo gerencia@empresa.co',
  celular: 'Ingresa 10 dígitos que inicien en 3.',
  password: 'La contraseña no cumple los tres requisitos.',
  aceptaTerminos: 'Debes aceptar los términos para continuar.'
}

const tieneNumeroOSimbolo = (valor) =>
  /[0-9]/.test(valor) || /[^A-Za-z0-9]/.test(valor)

export const REGLAS = {
  nombreRepresentante: (v) =>
    v.trim().length >= 3 || TEXTO.nombreRepresentante,
  tipoDocumento: (v) => !!v || TEXTO.tipoDocumento,
  numeroDocumento: (v) =>
    /^\d{6,12}$/.test(v.trim()) || TEXTO.numeroDocumento,
  nit: (v) =>
    /^\d{3}\.?\d{3}\.?\d{3}-?\d$/.test(v.replace(/\s/g, '')) || TEXTO.nit,
  razonSocial: (v) => v.trim().length >= 3 || TEXTO.razonSocial,
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) || TEXTO.email,
  celular: (v) => /^3\d{9}$/.test(v.trim()) || TEXTO.celular,
  password: (v) =>
    (v.length >= 8 && /[A-Z]/.test(v) && tieneNumeroOSimbolo(v)) ||
    TEXTO.password,
  aceptaTerminos: (v) => v === true || TEXTO.aceptaTerminos
}

export const requisitosPassword = (valor) => [
  { etiqueta: 'Mínimo 8 caracteres', cumple: valor.length >= 8 },
  { etiqueta: 'Una mayúscula', cumple: /[A-Z]/.test(valor) },
  { etiqueta: 'Número o símbolo', cumple: tieneNumeroOSimbolo(valor) }
]

export function useValidacion(formulario) {
  const tocados = reactive({})

  const errores = computed(() => {
    const salida = {}

    for (const campo of Object.keys(REGLAS)) {
      salida[campo] = REGLAS[campo](formulario[campo])
    }

    return salida
  })

  const esValido = computed(() =>
    Object.values(errores.value).every((resultado) => resultado === true)
  )

  const mensaje = (campo) =>
    tocados[campo] && errores.value[campo] !== true ? errores.value[campo] : ''

  const marcarTocado = (campo) => {
    tocados[campo] = true
  }

  const marcarTodo = () => {
    for (const campo of Object.keys(REGLAS)) tocados[campo] = true
  }

  const primerCampoInvalido = () =>
    Object.keys(REGLAS).find((campo) => errores.value[campo] !== true)

  return {
    tocados,
    errores,
    esValido,
    mensaje,
    marcarTocado,
    marcarTodo,
    primerCampoInvalido
  }
}
