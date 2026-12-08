<template>
  <div class="perfil">
    <header class="perfil__cabecera">
      <div>
        <p class="eyebrow">Cuenta y seguridad</p>
        <h1 class="perfil__titulo">Mi perfil</h1>
        <p class="perfil__subtitulo">
          Administra tus datos como representante legal, la información de la
          empresa y tus preferencias de notificación.
        </p>
      </div>

      <div class="perfil__acciones-cabecera">
        <span v-if="cuentaStore.perfilActualizado" class="perfil__sello">
          <Icono nombre="check-circulo" :size="12" />
          Actualizado {{ cuentaStore.perfilActualizado }}
        </span>
        <button
          v-if="!editando"
          class="btn btn--primario btn--compacto"
          type="button"
          @click="editar"
        >
          <Icono nombre="documento" :size="13" />
          Editar perfil
        </button>
      </div>
    </header>

    <div v-if="cuentaStore.mensaje" class="aviso aviso--accion" role="status">
      <span>{{ cuentaStore.mensaje }}</span>
      <button
        class="aviso__cerrar"
        type="button"
        aria-label="Cerrar aviso"
        @click="cuentaStore.eliminarMensaje()"
      >
        ×
      </button>
    </div>

    <div class="perfil__grid">
      <div class="perfil__columna">
        <!-- Representante -->
        <section class="card panel-info" aria-labelledby="titulo-representante">
          <header class="panel-info__cabecera">
            <h2 id="titulo-representante" class="modulo__titulo">
              Datos del representante legal
            </h2>
            <span v-if="editando" class="pastilla pastilla--alerta">Editando</span>
          </header>

          <dl v-if="!editando" class="datos--grid">
            <div>
              <dt>Nombre completo</dt>
              <dd>{{ cuentaStore.usuario.nombre }}</dd>
            </div>
            <div>
              <dt>Cargo</dt>
              <dd>{{ cuentaStore.usuario.cargo }}</dd>
            </div>
            <div>
              <dt>Correo de contacto</dt>
              <dd>{{ cuentaStore.usuario.correo }}</dd>
            </div>
            <div>
              <dt>Celular</dt>
              <dd>{{ formatearCelular(cuentaStore.usuario.celular) }}</dd>
            </div>
          </dl>

          <div v-else class="negocio__par">
            <CampoFormulario
              id="nombre"
              label="Nombre completo"
              requerido
              icono="usuario"
              :error="mensaje('nombre')"
            >
              <input
                id="nombre"
                v-model.trim="formulario.usuario.nombre"
                class="campo__input"
                type="text"
                autocomplete="name"
                :aria-invalid="!!mensaje('nombre')"
                @blur="marcarTocado('nombre')"
              />
            </CampoFormulario>

            <CampoFormulario
              id="cargo"
              label="Cargo"
              requerido
              icono="documento"
              :error="mensaje('cargo')"
            >
              <input
                id="cargo"
                v-model.trim="formulario.usuario.cargo"
                class="campo__input"
                type="text"
                :aria-invalid="!!mensaje('cargo')"
                @blur="marcarTocado('cargo')"
              />
            </CampoFormulario>

            <CampoFormulario
              id="correo"
              label="Correo de contacto"
              requerido
              icono="correo"
              :error="mensaje('correo')"
            >
              <input
                id="correo"
                v-model.trim="formulario.usuario.correo"
                class="campo__input"
                type="email"
                autocomplete="email"
                :aria-invalid="!!mensaje('correo')"
                @blur="marcarTocado('correo')"
              />
            </CampoFormulario>

            <CampoFormulario
              id="celular"
              label="Celular"
              requerido
              :error="mensaje('celular')"
            >
              <span class="campo__prefijo">+57</span>
              <input
                id="celular"
                v-model.trim="formulario.usuario.celular"
                class="campo__input"
                type="tel"
                inputmode="numeric"
                autocomplete="tel-national"
                :aria-invalid="!!mensaje('celular')"
                @blur="marcarTocado('celular')"
              />
            </CampoFormulario>
          </div>
        </section>

        <!-- Empresa -->
        <section class="card panel-info" aria-labelledby="titulo-empresa">
          <header class="panel-info__cabecera">
            <h2 id="titulo-empresa" class="modulo__titulo">
              Datos de la empresa
            </h2>
            <span class="pastilla pastilla--ok">
              <Icono nombre="check" :size="10" :grosor="3" />
              Verificada
            </span>
          </header>

          <dl v-if="!editando" class="datos--grid">
            <div>
              <dt>Razón social</dt>
              <dd>{{ cuentaStore.empresa.nombre }}</dd>
            </div>
            <div>
              <dt>NIT</dt>
              <dd>{{ cuentaStore.empresa.nit }}</dd>
            </div>
            <div>
              <dt>Actividad económica</dt>
              <dd>{{ cuentaStore.empresa.actividad }}</dd>
            </div>
            <div>
              <dt>Dirección</dt>
              <dd>{{ cuentaStore.empresa.direccion }}</dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>{{ cuentaStore.empresa.ciudad }}</dd>
            </div>
            <div>
              <dt>Constitución</dt>
              <dd>{{ cuentaStore.empresa.constitucion }}</dd>
            </div>
          </dl>

          <div v-else class="negocio__par">
            <CampoFormulario
              id="razonSocial"
              label="Razón social"
              requerido
              icono="tienda"
              :error="mensaje('razonSocial')"
            >
              <input
                id="razonSocial"
                v-model.trim="formulario.empresa.nombre"
                class="campo__input"
                type="text"
                autocomplete="organization"
                :aria-invalid="!!mensaje('razonSocial')"
                @blur="marcarTocado('razonSocial')"
              />
            </CampoFormulario>

            <CampoFormulario id="nitPerfil" label="NIT" ayuda="Solo lectura: cambiarlo exige re-verificación.">
              <Icono class="campo__icono" nombre="escudo" :size="15" />
              <input
                id="nitPerfil"
                :value="cuentaStore.empresa.nit"
                class="campo__input"
                type="text"
                readonly
              />
            </CampoFormulario>

            <CampoFormulario
              id="actividad"
              label="Actividad económica"
              requerido
              :error="mensaje('actividad')"
            >
              <select id="actividad" v-model="formulario.empresa.actividad">
                <option v-for="actividad in ACTIVIDADES" :key="actividad">
                  {{ actividad }}
                </option>
              </select>
              <Icono class="campo__icono" nombre="chevron" :size="14" />
            </CampoFormulario>

            <CampoFormulario
              id="ciudad"
              label="Ciudad"
              requerido
              :error="mensaje('ciudad')"
            >
              <select id="ciudad" v-model="formulario.empresa.ciudad">
                <option v-for="ciudad in CIUDADES" :key="ciudad">
                  {{ ciudad }}
                </option>
              </select>
              <Icono class="campo__icono" nombre="chevron" :size="14" />
            </CampoFormulario>

            <CampoFormulario
              id="direccion"
              label="Dirección comercial"
              requerido
              icono="tienda"
              :error="mensaje('direccion')"
            >
              <input
                id="direccion"
                v-model.trim="formulario.empresa.direccion"
                class="campo__input"
                type="text"
                autocomplete="street-address"
                :aria-invalid="!!mensaje('direccion')"
                @blur="marcarTocado('direccion')"
              />
            </CampoFormulario>
          </div>
        </section>
      </div>

      <aside class="columna-lateral">
        <!-- Preferencias -->
        <section class="card panel-info" aria-labelledby="titulo-preferencias">
          <h2 id="titulo-preferencias" class="modulo__titulo">
            Preferencias de notificación
          </h2>

          <div v-if="editando" class="perfil__preferencias">
            <label
              v-for="preferencia in PREFERENCIAS"
              :key="preferencia.id"
              class="preferencia"
            >
              <input
                v-model="formulario.preferencias[preferencia.id]"
                type="checkbox"
              />
              <span>
                <strong>{{ preferencia.titulo }}</strong>
                <small>{{ preferencia.texto }}</small>
              </span>
            </label>
          </div>

          <ul v-else class="perfil__preferencias-lista">
            <li v-for="preferencia in PREFERENCIAS" :key="preferencia.id">
              <Icono
                :nombre="cuentaStore.preferencias[preferencia.id] ? 'check-circulo' : 'alerta'"
                :size="13"
              />
              <span>
                <strong>{{ preferencia.titulo }}</strong>
                <small>
                  {{ cuentaStore.preferencias[preferencia.id] ? 'Activado' : 'Desactivado' }}
                </small>
              </span>
            </li>
          </ul>
        </section>

        <!-- Seguridad -->
        <section class="card panel-info" aria-labelledby="titulo-seguridad">
          <h2 id="titulo-seguridad" class="modulo__titulo">Seguridad</h2>

          <ul class="perfil__seguridad">
            <li>
              <Icono nombre="escudo" :size="13" />
              Acceso protegido con verificación 2FA
            </li>
            <li>
              <Icono nombre="reloj" :size="13" />
              La sesión expira a los 15 minutos de inactividad
            </li>
            <li>
              <Icono nombre="candado" :size="13" />
              Conexión cifrada TLS 1.3
            </li>
          </ul>

          <p class="perfil__nota">
            El NIT y el estado de verificación solo se modifican mediante el
            proceso de actualización documental.
          </p>
        </section>
      </aside>
    </div>

    <div v-if="editando" class="barra-acciones">
      <button class="btn btn--fantasma" type="button" @click="cancelar">
        <Icono nombre="flecha-izq" :size="13" />
        Cancelar
      </button>

      <span class="barra-acciones__siguiente">
        Los cambios se aplican de inmediato en todo el portal
      </span>

      <button class="btn btn--primario" type="button" @click="guardar">
        <Icono nombre="check" :size="14" :grosor="2.6" />
        Guardar cambios
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import CampoFormulario from '@shared/components/CampoFormulario.vue'
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()

const editando = ref(false)

const ACTIVIDADES = [
  'Comercio al por menor de ferretería',
  'Comercio al por menor',
  'Comercio al por mayor',
  'Servicios profesionales',
  'Manufactura',
  'Agroindustria',
  'Transporte y logística',
  'Alimentos y bebidas'
]

const CIUDADES = [
  'Bogotá D.C.',
  'Medellín',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Pereira',
  'Cartagena'
]

const PREFERENCIAS = [
  {
    id: 'email',
    titulo: 'Correo electrónico',
    texto: 'Estados de cuenta, certificados y notificaciones de pago.'
  },
  {
    id: 'sms',
    titulo: 'SMS',
    texto: 'Códigos de verificación y recordatorios de vencimiento.'
  },
  {
    id: 'whatsapp',
    titulo: 'WhatsApp',
    texto: 'Avisos del asesor asignado y novedades del crédito.'
  }
]

const formulario = reactive({
  usuario: { ...cuentaStore.usuario },
  empresa: { ...cuentaStore.empresa },
  preferencias: { ...cuentaStore.preferencias }
})

const tocados = reactive({})

const REGLAS = {
  nombre: (v) => v.trim().length >= 5 || 'Escribe el nombre completo',
  cargo: (v) => v.trim().length >= 3 || 'Indica el cargo',
  correo: (v) =>
    /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) ||
    'Escribe un correo válido',
  celular: (v) =>
    /^3\d{9}$/.test(v.trim()) || 'Ingresa 10 dígitos que inicien en 3',
  razonSocial: (v) => v.trim().length >= 3 || 'Escribe la razón social',
  actividad: (v) => !!v || 'Selecciona la actividad',
  ciudad: (v) => !!v || 'Selecciona la ciudad',
  direccion: (v) => v.trim().length >= 5 || 'Ingresa la dirección comercial'
}

const valores = computed(() => ({
  nombre: formulario.usuario.nombre,
  cargo: formulario.usuario.cargo,
  correo: formulario.usuario.correo,
  celular: formulario.usuario.celular,
  razonSocial: formulario.empresa.nombre,
  actividad: formulario.empresa.actividad,
  ciudad: formulario.empresa.ciudad,
  direccion: formulario.empresa.direccion
}))

const errores = computed(() => {
  const salida = {}
  for (const campo of Object.keys(REGLAS)) {
    salida[campo] = REGLAS[campo](valores.value[campo] ?? '')
  }
  return salida
})

const mensaje = (campo) =>
  tocados[campo] && errores.value[campo] !== true ? errores.value[campo] : ''

const marcarTocado = (campo) => {
  tocados[campo] = true
}

const formatearCelular = (numero) =>
  numero ? `${numero.slice(0, 3)} ${numero.slice(3, 6)} ${numero.slice(6)}` : '—'

const editar = () => {
  formulario.usuario = { ...cuentaStore.usuario }
  formulario.empresa = { ...cuentaStore.empresa }
  formulario.preferencias = { ...cuentaStore.preferencias }

  Object.keys(tocados).forEach((campo) => delete tocados[campo])
  cuentaStore.eliminarMensaje()
  editando.value = true
}

const cancelar = () => {
  editando.value = false
  Object.keys(tocados).forEach((campo) => delete tocados[campo])
}

const guardar = () => {
  Object.keys(REGLAS).forEach(marcarTocado)

  const valido = Object.values(errores.value).every(
    (resultado) => resultado === true
  )

  if (!valido) return

  cuentaStore.actualizarPerfil({
    usuario: { ...formulario.usuario },
    empresa: {
      ...formulario.empresa,
      nombre: formulario.empresa.nombre.trim(),
      direccion: formulario.empresa.direccion.trim()
    },
    preferencias: { ...formulario.preferencias }
  })

  editando.value = false
}
</script>
