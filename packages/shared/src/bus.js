/*
Bus de eventos del ecosistema de microfrontends.
Permite la comunicación desacoplada entre el Shell y los dominios sin
compartir implementaciones internas: solo el nombre del evento y el payload.

Uso:
  bus.on('finpyme:pago-realizado', (detalle) => { ... })  // devuelve unsubscribe
  bus.emit('finpyme:pago-realizado', { ... })
*/

const oyentes = (() => {
  // Module Federation empaqueta este paquete una vez por aplicación. Para que
  // los eventos crucen realmente entre el Shell y cada microfrontend, el mapa
  // de oyentes vive en un singleton del navegador (globalThis).
  const clave = '__finpyme_event_bus__'

  if (!globalThis[clave]) globalThis[clave] = new Map()

  return globalThis[clave]
})()

const suscribir = (evento, handler, { unicavez = false } = {}) => {
  if (typeof handler !== 'function') {
    throw new TypeError('El handler del evento debe ser una función')
  }

  if (!oyentes.has(evento)) oyentes.set(evento, new Set())

  const registro = (payload) => {
    if (unicavez) desuscribir(evento, registro)
    handler(payload)
  }

  oyentes.get(evento).add(registro)
  return () => desuscribir(evento, registro)
}

const desuscribir = (evento, registro) => {
  const conjunto = oyentes.get(evento)
  if (!conjunto) return

  conjunto.delete(registro)
  if (conjunto.size === 0) oyentes.delete(evento)
}

export const bus = {
  on(evento, handler) {
    return suscribir(evento, handler)
  },

  once(evento, handler) {
    return suscribir(evento, handler, { unicavez: true })
  },

  off(evento, handler) {
    desuscribir(evento, handler)
  },

  emit(evento, payload) {
    const conjunto = oyentes.get(evento)
    if (!conjunto) return

    // Copia defensiva: permite desuscribirse dentro del propio handler.
    ;[...conjunto].forEach((registro) => registro(payload))
  },

  limpiar() {
    oyentes.clear()
  }
}
