/*
La comunicación con el backend se encuentra completamente desacoplada del componente visual.
Esta separación es coherente con la arquitectura establecida para FinPyme.
*/

// dominios/empresa/api.js

import axios from 'axios'

// Permite ejecutar la demo sin backend (VITE_USE_MOCK=true en .env).
const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
  timeout: 15000
})

// La contraseña viaja al backend pero nunca se devuelve ni se guarda en el store.
const sinCredenciales = ({ password, ...datosPublicos }) => datosPublicos

export const empresaApi = {
  async registrar(datos) {
    if (useMock) {
      await new Promise((resolve) => setTimeout(resolve, 900))

      return {
        data: {
          id: `emp-${Date.now()}`,
          ...sinCredenciales(datos),
          estado: 'En verificación'
        }
      }
    }

    const respuesta = await api.post('/empresas', datos)
    return { data: sinCredenciales(respuesta.data) }
  }
}
