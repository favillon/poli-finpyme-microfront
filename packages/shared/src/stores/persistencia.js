/*
Persistencia mínima de la demo: guarda sesión, empresa y cuenta en
sessionStorage para que una recarga no expulse al usuario ni pierda el perfil.
Al cerrar el navegador se limpia.
*/

const PREFIJO = 'finpyme:'
const PERSISTIDOS = ['sesion', 'empresa', 'cuenta']

// Campos de interfaz que no deben sobrevivir a una recarga.
const VOLATILES = {
  cuenta: ['mensaje', 'error', 'simulacion']
}

const limpiar = (id, estado) => {
  const claves = VOLATILES[id]
  if (!claves) return estado

  const copia = { ...estado }
  claves.forEach((clave) => delete copia[clave])
  return copia
}

export function persistenciaDemo({ store }) {
  if (!PERSISTIDOS.includes(store.$id)) return

  const clave = PREFIJO + store.$id

  try {
    const guardado = sessionStorage.getItem(clave)

    if (guardado) store.$patch(JSON.parse(guardado))
  } catch {
    sessionStorage.removeItem(clave)
  }

  store.$subscribe(
    (_mutacion, estado) => {
      try {
        sessionStorage.setItem(clave, JSON.stringify(limpiar(store.$id, estado)))
      } catch {
        /* almacenamiento lleno o bloqueado: la demo sigue en memoria */
      }
    },
    { detached: true }
  )
}
