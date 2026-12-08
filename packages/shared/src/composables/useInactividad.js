// Cierra la sesión tras un periodo de inactividad, como promete la pantalla
// de acceso (la sesión expira para proteger las líneas de crédito).

import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSesionStore } from '../stores/sesion'
import { bus } from '../bus.js'

export const MINUTOS_INACTIVIDAD = 15

const CLAVE = 'finpyme:ultimaActividad'
const LIMITE_MS = MINUTOS_INACTIVIDAD * 60 * 1000
const INTERVALO_MS = 30000

export function useInactividad() {
  const router = useRouter()
  const sesionStore = useSesionStore()

  let temporizador = null

  const registrarActividad = () => {
    try {
      sessionStorage.setItem(CLAVE, String(Date.now()))
    } catch {
      /* almacenamiento bloqueado */
    }
  }

  const expirar = () => {
    const email = sesionStore.email

    sesionStore.cerrarSesion()
    bus.emit('finpyme:sesion-cerrada', { email, motivo: 'inactividad' })
    sessionStorage.removeItem(CLAVE)
    router.push({ path: '/', query: { expirada: '1' } })
  }

  const verificar = () => {
    let ultima = Number(sessionStorage.getItem(CLAVE))

    if (!ultima) {
      registrarActividad()
      return
    }

    if (Date.now() - ultima > LIMITE_MS) expirar()
  }

  onMounted(() => {
    verificar()
    if (!sesionStore.autenticada) return

    registrarActividad()
    temporizador = setInterval(verificar, INTERVALO_MS)
    window.addEventListener('pointerdown', registrarActividad, { passive: true })
    window.addEventListener('keydown', registrarActividad)
  })

  onUnmounted(() => {
    clearInterval(temporizador)
    window.removeEventListener('pointerdown', registrarActividad)
    window.removeEventListener('keydown', registrarActividad)
  })
}
