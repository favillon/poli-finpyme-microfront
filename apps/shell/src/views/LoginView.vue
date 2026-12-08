<!--
Página de inicio (login). La vista solo captura datos y despacha acciones
al store de sesión; no escribe estado global.
-->

<template>
  <div class="pagina-login">
    <div class="contenedor">
      <div class="grid-login">
        <section class="card card--login" aria-labelledby="titulo-login">
          <div class="login-badges">
            <span class="pill-suave">
              <Icono nombre="documento" :size="11" :grosor="2" />
              Portal empresarial y pymes
            </span>
            <span class="estado-servidor">
              <span class="punto-verde" aria-hidden="true"></span>
              Servidor Seguro Bogotá DC
            </span>
          </div>

          <h1 id="titulo-login" class="titulo">
            Iniciar sesión en tu cuenta empresarial
          </h1>

          <p class="subtitulo">
            Gestiona el capital de trabajo, cupos rotativos y la cartera de tu
            negocio en tiempo real.
          </p>

          <p v-if="sesionExpirada" class="aviso" role="status">
            Tu sesión expiró por inactividad. Ingresa de nuevo para continuar.
          </p>

          <form novalidate @submit.prevent="ingresar">
            <CampoFormulario
              id="email"
              label="Correo electrónico institucional o del Representante Legal"
              icono="correo"
              :error="mensaje('email')"
            >
              <input
                id="email"
                v-model.trim="formulario.email"
                class="campo__input"
                type="email"
                autocomplete="username"
                placeholder="gerencia@ferreteriaelprogreso.co"
                :aria-invalid="!!mensaje('email')"
                @blur="marcarTocado('email')"
              />
            </CampoFormulario>

            <CampoFormulario
              id="password"
              label="Contraseña de acceso"
              icono="candado"
              :error="mensaje('password')"
            >
              <input
                id="password"
                v-model="formulario.password"
                class="campo__input"
                :type="mostrarPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="••••••••••"
                :aria-invalid="!!mensaje('password')"
                @blur="alSalirPassword"
              />
              <button
                type="button"
                class="campo__accion"
                :aria-pressed="mostrarPassword"
                @click="mostrarPassword = !mostrarPassword"
              >
                <Icono nombre="ojo" :size="13" />
                {{ mostrarPassword ? 'Ocultar' : 'Mostrar' }}
              </button>

              <template #cabecera>
                <a
                  href="#recuperar"
                  class="campo__enlace"
                  @click.prevent="mostrarAviso = true"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </template>
            </CampoFormulario>

            <!-- Verificación 2FA -->
            <div class="tarjeta-2fa">
              <div class="tarjeta-2fa__cabecera">
                <span class="tarjeta-2fa__icono">
                  <Icono nombre="candado" :size="15" />
                </span>
                <h2 class="tarjeta-2fa__titulo">
                  Verificación de Identidad (2FA)
                </h2>
                <span class="tarjeta-2fa__paso">Paso 2 de 2</span>
              </div>

              <p class="tarjeta-2fa__texto">
                Código de 6 dígitos enviado por SMS al celular registrado
                terminando en *** 8940
              </p>

              <CodigoOtp
                ref="otp"
                v-model="formulario.codigo"
                :disabled="!sesionStore.codigoSolicitado"
                :error="!!mensaje('codigo')"
                @complete="marcarTocado('codigo')"
              />

              <div class="tarjeta-2fa__pie">
                <span>Código caducado o no recibido</span>
                <button
                  type="button"
                  class="campo__accion"
                  :disabled="sesionStore.enviando"
                  @click="solicitar"
                >
                  Reenviar SMS
                </button>
              </div>

              <p v-if="sesionStore.codigoDemo" class="nota-demo">
                Modo demo · usa el código
                <strong>{{ sesionStore.codigoDemo }}</strong>
              </p>
            </div>

            <p v-if="aviso" class="aviso" role="status">{{ aviso }}</p>

            <p v-if="sesionStore.error" class="error" role="alert">
              {{ sesionStore.error }}
            </p>

            <p v-if="mostrarAviso" class="nota-demo">
              La recuperación de contraseña no forma parte de esta demo
              académica.
            </p>

            <button
              class="btn btn--primario"
              type="submit"
              :disabled="sesionStore.enviando"
            >
              <template v-if="sesionStore.enviando">
                Validando...
              </template>
              <template v-else>
                Ingresar a FinPyme
                <Icono nombre="flecha" :size="16" />
              </template>
            </button>

            <p class="login-proteccion">
              <Icono nombre="escudo" :size="14" />
              Protección con cifrado bancario TLS 1.3 y cookie de sesión
              HttpOnly. Tu sesión expira tras inactividad para proteger el
              acceso a tu cuenta y líneas de crédito.
            </p>
          </form>

          <div class="caja-suave">
            <div>
              <strong>¿Tu empresa aún no tiene cuenta?</strong>
              <p>Regístrate y verifica tu NIT en menos de 10 minutos.</p>
            </div>

            <RouterLink to="/registro" class="btn btn--secundario">
              Crear cuenta
              <Icono nombre="flecha" :size="14" />
            </RouterLink>
          </div>
        </section>

        <PanelInstitucional />
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSesionStore } from '@shared/stores/sesion'
import { useEmpresaStore } from '@shared/stores/empresa'
import { useValidacionLogin } from '@shared/composables/useValidacionLogin'
import CampoFormulario from '@shared/components/CampoFormulario.vue'
import CodigoOtp from '@/components/CodigoOtp.vue'
import Icono from '@shared/components/Icono.vue'
import PanelInstitucional from '@/components/PanelInstitucional.vue'

const router = useRouter()
const route = useRoute()
const sesionStore = useSesionStore()
const empresaStore = useEmpresaStore()

const sesionExpirada = route.query.expirada === '1'

const formulario = reactive({
  email: '',
  password: '',
  codigo: ''
})

const mostrarPassword = ref(false)
const mostrarAviso = ref(false)
const aviso = ref('')
const otp = ref(null)

const { credencialesValidas, esValido, mensaje, marcarTocado } =
  useValidacionLogin(formulario)

const solicitar = async () => {
  marcarTocado('email')
  aviso.value = ''

  if (!credencialesValidas.value) {
    await nextTick()
    document.getElementById('email')?.focus()
    return
  }

  const ok = await sesionStore.solicitarCodigo(formulario.email)

  if (ok) {
    formulario.codigo = ''
    aviso.value =
      'Código enviado por SMS al celular registrado terminando en *** 8940.'
    await nextTick()
    otp.value?.enfocar()
  }
}

const alSalirPassword = async () => {
  marcarTocado('password')

  if (credencialesValidas.value && !sesionStore.codigoSolicitado) {
    await solicitar()
  }
}

const ingresar = async () => {
  marcarTocado('email')
  marcarTocado('password')

  if (!credencialesValidas.value) {
    await nextTick()
    const campo = mensaje('email') ? 'email' : 'password'
    document.getElementById(campo)?.focus()
    return
  }

  if (!sesionStore.codigoSolicitado) {
    await solicitar()
    return
  }

  marcarTocado('codigo')

  if (!esValido.value) {
    await nextTick()
    otp.value?.enfocar()
    return
  }

  aviso.value = ''
  const ok = await sesionStore.verificarCodigo(
    formulario.email,
    formulario.password,
    formulario.codigo
  )

  if (ok) {
    // Orquestación del Shell: al autenticar, la empresa demo queda verificada.
    empresaStore.iniciarSesionDemo(formulario.email)
    await router.push('/inicio')
  }
}
</script>
