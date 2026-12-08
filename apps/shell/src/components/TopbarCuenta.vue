<template>
  <header class="topbar-cuenta">
    <div class="topbar-cuenta__migas">
      <strong>FinPyme</strong>
      <Icono nombre="chevron" :size="14" />
      <span>Portal Empresarial</span>
    </div>

    <div class="topbar-cuenta__acciones">
      <span class="topbar-cuenta__vigilado">
        <Icono nombre="escudo" :size="13" />
        Vigilado Superintendencia Financiera de Colombia
      </span>

      <AppBusqueda />

      <details class="menu-notif">
        <summary class="topbar-cuenta__icono" aria-label="Notificaciones">
          <Icono nombre="campana" :size="16" />
          <span v-if="cuentaStore.noLeidas" class="topbar-cuenta__badge">
            {{ cuentaStore.noLeidas }}
          </span>
        </summary>

        <div class="menu-notif__panel">
          <header class="menu-notif__cabecera">
            <strong>Notificaciones</strong>
            <button
              v-if="cuentaStore.noLeidas"
              class="menu-notif__accion"
              type="button"
              @click="cuentaStore.marcarNotificacionesLeidas()"
            >
              Marcar leídas
            </button>
          </header>

          <ul class="menu-notif__lista">
            <li
              v-for="notificacion in cuentaStore.notificaciones"
              :key="notificacion.id"
              :class="{ 'menu-notif__item--nueva': !notificacion.leida }"
            >
              <span class="menu-notif__punto" aria-hidden="true"></span>
              <div>
                <strong>{{ notificacion.titulo }}</strong>
                <p>{{ notificacion.texto }}</p>
                <span class="menu-notif__fecha">{{ notificacion.fecha }}</span>
              </div>
            </li>
          </ul>
        </div>
      </details>

      <details class="menu-usuario">
        <summary
          class="topbar-cuenta__usuario"
          aria-label="Menú de la cuenta"
        >
          <span class="lateral__avatar lateral__avatar--chico" aria-hidden="true">
            {{ cuentaStore.usuario.iniciales }}
          </span>
          <span class="topbar-cuenta__usuario-texto">
            <strong>{{ cuentaStore.usuario.nombre }}</strong>
            <span>Empresa: El Progreso</span>
          </span>
          <Icono nombre="chevron" :size="14" />
        </summary>

        <div class="menu-usuario__panel">
          <p class="menu-usuario__nombre">{{ cuentaStore.usuario.nombre }}</p>
          <p class="menu-usuario__correo">
            {{ cuentaStore.usuario.correo }}
          </p>

          <hr class="menu-usuario__separador" />

          <RouterLink to="/perfil" class="menu-usuario__item">
            <Icono nombre="usuario" :size="14" />
            Mi perfil
          </RouterLink>

          <RouterLink to="/documentos" class="menu-usuario__item">
            <Icono nombre="carpeta" :size="14" />
            Documentos y Empresa
          </RouterLink>

          <RouterLink to="/inicio" class="menu-usuario__item">
            <Icono nombre="inicio" :size="14" />
            Resumen de la cuenta
          </RouterLink>

          <button class="menu-usuario__item menu-usuario__item--salir" type="button" @click="salir">
            <Icono nombre="flecha-izq" :size="14" />
            Cerrar sesión
          </button>
        </div>
      </details>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import Icono from '@shared/components/Icono.vue'
import AppBusqueda from './AppBusqueda.vue'
import { useCuentaStore } from '@shared/stores/cuenta'
import { useSesionStore } from '@shared/stores/sesion'
import { useEmpresaStore } from '@shared/stores/empresa'
import { bus } from '@shared/bus.js'

const router = useRouter()
const cuentaStore = useCuentaStore()
const sesionStore = useSesionStore()
const empresaStore = useEmpresaStore()

const salir = () => {
  const email = sesionStore.email

  sesionStore.cerrarSesion()
  empresaStore.reiniciar()

  // Notifica a los microfrontends interesados (p. ej. limpiar borradores).
  bus.emit('finpyme:sesion-cerrada', { email })

  router.push('/')
}
</script>
