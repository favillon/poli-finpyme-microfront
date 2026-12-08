<!--
La vista únicamente captura datos y ejecuta acciones sobre el Store.
No escribe estado global: despacha acciones y consume getters.
-->

<template>
  <div class="pagina-registro">
    <section class="hero">
      <div class="contenedor hero__contenido">
        <span class="pill-paso">
          <span class="pill-paso__punto" aria-hidden="true"></span>
          Paso 1 / 5 · Cuenta y Representante
        </span>

        <span class="hero__progreso">
          Progreso general: <strong>{{ progreso }}%</strong>
        </span>
      </div>
    </section>

    <AppStepper :paso="1" />

    <div class="contenedor">
      <div class="grid-registro">
        <section class="card card--form" aria-labelledby="titulo-registro">
          <!-- ---------- Formulario ---------- -->
          <template v-if="!empresaStore.empresa">
            <p class="eyebrow">Registro rápido institucional</p>

            <h1 id="titulo-registro" class="titulo">
              Crea tu cuenta empresarial en FinPyme
            </h1>

            <p class="subtitulo">
              Comienza tu solicitud de microcrédito de capital de trabajo con
              aprobación en 24 horas hábiles y tasa subsidiada.
            </p>

            <form novalidate @submit.prevent="enviar">
              <CampoFormulario
                id="nombreRepresentante"
                label="Nombre completo del Representante Legal"
                requerido
                icono="usuario"
                ayuda="Tal como figura en el certificado de Cámara de Comercio."
                :error="mensaje('nombreRepresentante')"
              >
                <input
                  id="nombreRepresentante"
                  v-model="formulario.nombreRepresentante"
                  class="campo__input"
                  type="text"
                  autocomplete="name"
                  placeholder="Ej. Carlos Mendoza Villamil"
                  :aria-invalid="!!mensaje('nombreRepresentante')"
                  @blur="marcarTocado('nombreRepresentante')"
                />
              </CampoFormulario>

              <div class="campo" :class="{ 'campo--error': !!errorDocumento }">
                <div class="campo__cabecera">
                  <span class="campo__label" id="label-documento">
                    Documento de Identificación
                  </span>
                  <span class="campo__requerido">
                    Requerido <em aria-hidden="true">*</em>
                  </span>
                </div>

                <div class="campo__par">
                  <div class="campo__control">
                    <select
                      id="tipoDocumento"
                      v-model="formulario.tipoDocumento"
                      aria-label="Tipo de documento"
                      :aria-invalid="!!mensaje('tipoDocumento')"
                      @blur="marcarTocado('tipoDocumento')"
                    >
                      <option value="CC">C.C. / Cédula</option>
                      <option value="CE">C.E. / Extranjería</option>
                      <option value="PAS">Pasaporte</option>
                      <option value="NIT">NIT</option>
                    </select>
                    <Icono class="campo__icono" nombre="chevron" :size="15" />
                  </div>

                  <div class="campo__control">
                    <Icono class="campo__icono" nombre="documento" :size="16" />
                    <input
                      id="numeroDocumento"
                      v-model="formulario.numeroDocumento"
                      class="campo__input"
                      type="text"
                      inputmode="numeric"
                      autocomplete="off"
                      placeholder="Número de documento (sin puntos ni guiones)"
                      :aria-invalid="!!mensaje('numeroDocumento')"
                      @blur="marcarTocado('numeroDocumento')"
                    />
                  </div>
                </div>

                <p v-if="errorDocumento" class="campo__error" role="alert">
                  <Icono nombre="alerta" :size="13" :grosor="2" />
                  {{ errorDocumento }}
                </p>
              </div>

              <CampoFormulario
                id="nit"
                label="NIT de la empresa"
                requerido
                icono="documento"
                ayuda="Con dígito de verificación, como aparece en el RUT."
                :error="mensaje('nit')"
              >
                <input
                  id="nit"
                  v-model="formulario.nit"
                  class="campo__input"
                  type="text"
                  inputmode="numeric"
                  autocomplete="off"
                  placeholder="900.123.456-7"
                  :aria-invalid="!!mensaje('nit')"
                  @blur="marcarTocado('nit')"
                />
              </CampoFormulario>

              <CampoFormulario
                id="razonSocial"
                label="Razón social"
                requerido
                icono="documento"
                :error="mensaje('razonSocial')"
              >
                <input
                  id="razonSocial"
                  v-model="formulario.razonSocial"
                  class="campo__input"
                  type="text"
                  autocomplete="organization"
                  placeholder="Ej. Confitería Alborada S.A.S."
                  :aria-invalid="!!mensaje('razonSocial')"
                  @blur="marcarTocado('razonSocial')"
                />
              </CampoFormulario>

              <CampoFormulario
                id="email"
                label="Correo corporativo o de facturación"
                requerido
                icono="correo"
                :error="mensaje('email')"
              >
                <input
                  id="email"
                  v-model="formulario.email"
                  class="campo__input"
                  type="email"
                  autocomplete="email"
                  placeholder="gerencia@empresa.co"
                  :aria-invalid="!!mensaje('email')"
                  @blur="marcarTocado('email')"
                />
              </CampoFormulario>

              <CampoFormulario
                id="celular"
                label="Celular de contacto comercial"
                requerido
                :error="mensaje('celular')"
              >
                <span class="campo__prefijo">+57</span>
                <input
                  id="celular"
                  v-model="formulario.celular"
                  class="campo__input"
                  type="tel"
                  inputmode="numeric"
                  autocomplete="tel-national"
                  placeholder="300 123 4567"
                  :aria-invalid="!!mensaje('celular')"
                  @blur="marcarTocado('celular')"
                />
                <template #pie>
                  <p class="campo__nota">
                    Te enviaremos un SMS con clave transaccional de 6 dígitos.
                  </p>
                </template>
              </CampoFormulario>

              <CampoFormulario
                id="password"
                label="Contraseña de acceso seguro"
                requerido
                icono="candado"
                :error="mensaje('password')"
              >
                <input
                  id="password"
                  v-model="formulario.password"
                  class="campo__input"
                  :type="mostrarPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Escribe tu contraseña maestra"
                  :aria-invalid="!!mensaje('password')"
                  @blur="marcarTocado('password')"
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
                <template #pie>
                  <ul class="requisitos">
                    <li
                      v-for="r in requisitos"
                      :key="r.etiqueta"
                      class="requisito"
                      :class="{ 'requisito--ok': r.cumple }"
                    >
                      <span class="requisito__marca" aria-hidden="true">
                        <Icono
                          v-if="r.cumple"
                          nombre="check"
                          :size="9"
                          :grosor="3.2"
                        />
                      </span>
                      {{ r.etiqueta }}
                    </li>
                  </ul>
                </template>
              </CampoFormulario>

              <div
                class="consentimiento"
                :class="{ 'consentimiento--error': !!mensaje('aceptaTerminos') }"
              >
                <input
                  id="aceptaTerminos"
                  v-model="formulario.aceptaTerminos"
                  type="checkbox"
                  :aria-invalid="!!mensaje('aceptaTerminos')"
                  @change="marcarTocado('aceptaTerminos')"
                />
                <label for="aceptaTerminos">
                  Acepto expresamente la consulta en centrales de riesgo
                  financiero y la
                  <a href="#terminos" @click.prevent>política de tratamiento de datos</a>
                  personales para personas jurídicas y representantes de
                  FinPyme Colombia S.A.
                </label>
              </div>

              <p v-if="mensaje('aceptaTerminos')" class="campo__error" role="alert">
                <Icono nombre="alerta" :size="13" :grosor="2" />
                {{ mensaje('aceptaTerminos') }}
              </p>

              <div v-if="empresaStore.error" class="error" role="alert">
                {{ empresaStore.error }}
              </div>

              <button
                class="btn btn--primario"
                type="submit"
                style="margin-top: 20px"
                :disabled="empresaStore.loading"
              >
                <template v-if="empresaStore.loading">
                  Creando cuenta...
                </template>
                <template v-else>
                  Crear cuenta y continuar a Datos de la Empresa
                  <Icono nombre="flecha" :size="16" />
                </template>
              </button>

              <p class="login">
                ¿Ya tienes una cuenta registrada en FinPyme?
                <RouterLink to="/">
                  Iniciar sesión
                  <Icono nombre="flecha" :size="12" />
                </RouterLink>
              </p>
            </form>
          </template>

          <!-- ---------- Éxito ---------- -->
          <template v-else>
            <div class="exito">
              <div class="exito__icono">
                <Icono nombre="check-circulo" :size="26" :grosor="1.9" />
              </div>

              <p class="eyebrow">Registro completado</p>

              <h1 id="titulo-registro" class="titulo">
                Tu cuenta empresarial está en verificación
              </h1>

              <p class="subtitulo">
                La empresa quedó guardada en el store de Pinia. Un analista
                validará el NIT contra la Cámara de Comercio en menos de 24
                horas hábiles.
              </p>

              <div class="aviso">
                Estado en el store: <strong>{{ empresaStore.estado }}</strong>
                <template v-if="empresaStore.empresaVerificada">
                  · empresa verificada
                </template>
              </div>

              <dl class="datos">
                <dt>ID</dt>
                <dd>{{ empresaStore.empresa.id }}</dd>
                <dt>Representante</dt>
                <dd>{{ empresaStore.empresa.nombreRepresentante }}</dd>
                <dt>NIT</dt>
                <dd>{{ empresaStore.empresa.nit }}</dd>
                <dt>Razón social</dt>
                <dd>{{ empresaStore.empresa.razonSocial }}</dd>
                <dt>Correo</dt>
                <dd>{{ empresaStore.empresa.email }}</dd>
                <dt>Celular</dt>
                <dd>+57 {{ empresaStore.empresa.celular }}</dd>
              </dl>

              <button
                class="btn btn--primario"
                type="button"
                style="margin-top: 22px"
                @click="simularVerificacion"
              >
                Simular verificación (demo)
                <Icono nombre="flecha" :size="16" />
              </button>

              <button
                class="btn btn--fantasma"
                type="button"
                style="margin-top: 8px"
                @click="reiniciar"
              >
                Registrar otra empresa
              </button>
            </div>
          </template>
        </section>

        <aside class="sidebar" aria-label="Información complementaria">
          <TarjetaBeneficios />
          <TarjetaTestimonio />
          <TarjetaSeguridad />
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useEmpresaStore } from '@shared/stores/empresa'
import { requisitosPassword, useValidacion } from '@shared/composables/useValidacionRegistro'
import AppStepper from '@shared/components/AppStepper.vue'
import CampoFormulario from '@shared/components/CampoFormulario.vue'
import Icono from '@shared/components/Icono.vue'
import TarjetaBeneficios from '@/components/TarjetaBeneficios.vue'
import TarjetaSeguridad from '@/components/TarjetaSeguridad.vue'
import TarjetaTestimonio from '@/components/TarjetaTestimonio.vue'

const router = useRouter()
const empresaStore = useEmpresaStore()

const progreso = 20
const mostrarPassword = ref(false)

const INICIAL = {
  nombreRepresentante: '',
  tipoDocumento: 'CC',
  numeroDocumento: '',
  nit: '',
  razonSocial: '',
  email: '',
  celular: '',
  password: '',
  aceptaTerminos: false
}

const formulario = reactive({ ...INICIAL })

const { esValido, mensaje, marcarTocado, marcarTodo, primerCampoInvalido } =
  useValidacion(formulario)

const requisitos = computed(() => requisitosPassword(formulario.password))

const errorDocumento = computed(
  () => mensaje('tipoDocumento') || mensaje('numeroDocumento')
)

const enviar = async () => {
  marcarTodo()

  if (!esValido.value) {
    await nextTick()
    const campo = primerCampoInvalido()
    document.getElementById(campo)?.focus()
    return
  }

  await empresaStore.registrarEmpresa({ ...formulario })
}

const simularVerificacion = async () => {
  if (empresaStore.setVerificada()) {
    await router.push('/inicio')
  }
}

const reiniciar = () => {
  empresaStore.reiniciar()
  Object.assign(formulario, INICIAL)
  mostrarPassword.value = false
}
</script>
