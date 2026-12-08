// dominios/sesion/api.js

import axios from 'axios'

const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

// Código fijo de la demo: se muestra en pantalla para poder probar sin SMS real.
const CODIGO_DEMO = '123456'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
  timeout: 15000
})

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const sesionApi = {
  async solicitarCodigo(email) {
    if (useMock) {
      await esperar(700)
      return { data: { email, codigoDemo: CODIGO_DEMO } }
    }

    return api.post('/auth/otp', { email })
  },

  async verificarCodigo({ email, password, codigo }) {
    if (useMock) {
      await esperar(900)

      if (codigo !== CODIGO_DEMO) {
        throw new Error('El código no coincide. Revisa el SMS o reenvíalo.')
      }

      return { data: { email, token: 'demo-token' } }
    }

    return api.post('/auth/login', { email, password, codigo })
  }
}
