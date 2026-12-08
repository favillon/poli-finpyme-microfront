import { computed, reactive } from 'vue'

const REGLAS = {
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) ||
    'Escribe un correo válido, por ejemplo gerencia@empresa.co',
  password: (v) =>
    v.length >= 6 || 'Ingresa tu contraseña de acceso.',
  codigo: (v) => /^\d{6}$/.test(v.trim()) || 'El código debe tener 6 dígitos.'
}

export function useValidacionLogin(formulario) {
  const tocados = reactive({})

  const errores = computed(() => {
    const salida = {}

    for (const campo of Object.keys(REGLAS)) {
      salida[campo] = REGLAS[campo](formulario[campo])
    }

    return salida
  })

  const credencialesValidas = computed(
    () => errores.value.email === true && errores.value.password === true
  )

  const esValido = computed(() =>
    Object.values(errores.value).every((resultado) => resultado === true)
  )

  const mensaje = (campo) =>
    tocados[campo] && errores.value[campo] !== true ? errores.value[campo] : ''

  const marcarTocado = (campo) => {
    tocados[campo] = true
  }

  return {
    tocados,
    errores,
    credencialesValidas,
    esValido,
    mensaje,
    marcarTocado
  }
}
