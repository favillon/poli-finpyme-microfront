<template>
  <div class="busqueda">
    <Icono class="busqueda__icono" nombre="buscar" :size="15" />

    <input
      v-model.trim="consulta"
      class="busqueda__input"
      type="search"
      placeholder="Buscar en FinPyme..."
      aria-label="Buscar secciones y acciones"
      @focus="abierto = true"
      @keydown.esc.prevent="cerrar"
      @keydown.enter.prevent="abrirPrimero"
      @blur="cerrarConRetraso"
    />

    <div v-if="abierto && consulta.length > 0" class="busqueda__panel">
      <ul v-if="resultados.length" class="busqueda__lista">
        <li v-for="resultado in resultados" :key="resultado.titulo">
          <button type="button" class="busqueda__item" @mousedown.prevent="ir(resultado)">
            <Icono :nombre="resultado.icono" :size="13" />
            <span>
              <strong>{{ resultado.titulo }}</strong>
              <small>{{ resultado.seccion }}</small>
            </span>
          </button>
        </li>
      </ul>

      <p v-else class="busqueda__vacio">
        Sin resultados para “{{ consulta }}”
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icono from '@shared/components/Icono.vue'

const router = useRouter()

const consulta = ref('')
const abierto = ref(false)

const INDICE = [
  {
    titulo: 'Resumen de la cuenta',
    seccion: 'Inicio',
    ruta: '/inicio',
    icono: 'inicio',
    claves: 'saldo cupo credito resumen dashboard'
  },
  {
    titulo: 'Mis créditos y amortización',
    seccion: 'Portafolio',
    ruta: '/creditos',
    icono: 'credito',
    claves: 'tabla cuotas pagos plan mora'
  },
  {
    titulo: 'Solicitud de crédito',
    seccion: 'Wizard',
    ruta: '/solicitud/negocio',
    icono: 'solicitud',
    claves: 'nuevo prestamo monto plazo documentos firma'
  },
  {
    titulo: 'Estado de la solicitud',
    seccion: 'Radicado',
    ruta: '/solicitud/estado',
    icono: 'reloj',
    claves: 'tramite radicado comite'
  },
  {
    titulo: 'Gestión de pagos PSE',
    seccion: 'Pagos',
    ruta: '/pagos',
    icono: 'transferir',
    claves: 'pagar cuota pse ach corresponsal certificado'
  },
  {
    titulo: 'Documentos y empresa',
    seccion: 'Expediente',
    ruta: '/documentos',
    icono: 'carpeta',
    claves: 'rut camara comercio representante legal expediente'
  },
  {
    titulo: 'Certificado tributario anual',
    seccion: 'Pagos',
    ruta: '/pagos',
    icono: 'certificado',
    claves: 'retencion dian impuestos descargar'
  }
]

const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const resultados = computed(() => {
  const termino = normalizar(consulta.value)

  if (termino.length < 2) return []

  const puntaje = (item) => {
    if (normalizar(item.titulo).includes(termino)) return 2
    if (
      normalizar(`${item.seccion} ${item.claves}`).includes(termino)
    ) {
      return 1
    }
    return 0
  }

  return INDICE.map((item) => ({ item, puntos: puntaje(item) }))
    .filter(({ puntos }) => puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 6)
    .map(({ item }) => item)
})

const ir = (resultado) => {
  router.push(resultado.ruta)
  cerrar()
}

const abrirPrimero = () => {
  if (resultados.value.length) ir(resultados.value[0])
}

const cerrar = () => {
  abierto.value = false
  consulta.value = ''
}

const cerrarConRetraso = () => {
  setTimeout(() => {
    abierto.value = false
  }, 150)
}
</script>
