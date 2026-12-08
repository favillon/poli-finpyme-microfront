<template>
  <div class="documentos">
    <EncabezadoEmpresa />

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

    <div class="documentos__grid">
      <div class="documentos__columna">
        <section class="card panel-info" aria-labelledby="titulo-info">
          <header class="panel-info__cabecera">
            <h2 id="titulo-info" class="modulo__titulo">
              Información empresarial
            </h2>
            <span class="pastilla pastilla--ok">
              <Icono nombre="check" :size="10" :grosor="3" />
              Verificada
            </span>
          </header>

          <dl class="datos datos--grid">
            <div>
              <dt>Razón social</dt>
              <dd>{{ empresa.nombre }}</dd>
            </div>
            <div>
              <dt>NIT</dt>
              <dd>{{ empresa.nit }}</dd>
            </div>
            <div>
              <dt>Representante legal</dt>
              <dd>{{ usuario.nombre }}</dd>
            </div>
            <div>
              <dt>Correo de facturación</dt>
              <dd>{{ correo }}</dd>
            </div>
            <div>
              <dt>Celular</dt>
              <dd>{{ celular }}</dd>
            </div>
            <div>
              <dt>Dirección</dt>
              <dd>{{ empresa.direccion }}, {{ empresa.ciudad }}</dd>
            </div>
            <div>
              <dt>Actividad económica</dt>
              <dd>{{ empresa.actividad }}</dd>
            </div>
            <div>
              <dt>Constitución</dt>
              <dd>{{ empresa.constitucion }}</dd>
            </div>
            <div>
              <dt>Clasificación</dt>
              <dd>{{ empresa.decreto }}</dd>
            </div>
          </dl>
        </section>

        <section class="card tabla-docs" aria-labelledby="titulo-docs">
          <header class="tabla-docs__cabecera">
            <div>
              <h2 id="titulo-docs" class="modulo__titulo">
                Documentos del expediente
              </h2>
              <p class="modulo__subtitulo">
                {{ aprobados }} de {{ documentos.length }} documentos aprobados
                para tu línea de crédito
              </p>
            </div>
          </header>

          <div class="tabla-contenedor">
            <table class="tabla">
              <thead>
                <tr>
                  <th scope="col">Documento</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Fecha</th>
                  <th scope="col">Estado</th>
                  <th scope="col" class="tabla__accion-col">Acción</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="documento in documentos" :key="documento.id">
                  <td>
                    <span class="doc-chip doc-chip--pdf" aria-hidden="true">
                      <Icono nombre="archivo" :size="13" />
                    </span>
                    <span class="tabla__documento">{{ documento.nombre }}</span>
                  </td>
                  <td class="tabla__secundario">{{ documento.tipo }}</td>
                  <td class="tabla__secundario">{{ documento.fecha }}</td>
                  <td>
                    <span
                      class="pastilla"
                      :class="
                        documento.estado === 'Aprobado'
                          ? 'pastilla--ok'
                          : 'pastilla--alerta'
                      "
                    >
                      {{ documento.estado }}
                    </span>
                  </td>
                  <td class="tabla__accion-col">
                    <button
                      class="btn-doc"
                      type="button"
                      @click="cuentaStore.descargarDocumento(documento)"
                    >
                      <Icono nombre="descarga" :size="12" />
                      Descargar
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div class="columna-lateral">
        <section class="card panel-representante" aria-labelledby="titulo-rep">
          <h2 id="titulo-rep" class="modulo__titulo">Representante legal</h2>

          <div class="panel-representante__perfil">
            <span class="lateral__avatar lateral__avatar--asesor" aria-hidden="true">
              {{ usuario.iniciales }}
            </span>
            <div>
              <strong>{{ usuario.nombre }}</strong>
              <span>{{ usuario.cargo }}</span>
            </div>
          </div>

          <ul class="panel-asesora__contacto">
            <li>
              <Icono nombre="correo" :size="12" />
              {{ correo }}
            </li>
            <li>
              <Icono nombre="telefono" :size="12" />
              {{ celular }}
            </li>
            <li>
              <Icono nombre="escudo" :size="12" />
              Facultades vigentes ante Cámara de Comercio
            </li>
          </ul>

          <RouterLink to="/perfil" class="btn btn--contorno btn--compacto">
            <Icono nombre="documento" :size="12" />
            Editar información
          </RouterLink>
        </section>

        <section class="card panel-expediente" aria-labelledby="titulo-expediente">
          <span class="panel-certificado__icono" aria-hidden="true">
            <Icono nombre="carpeta" :size="18" />
          </span>
          <h2 id="titulo-expediente" class="modulo__titulo">Expediente completo</h2>
          <p class="texto-lateral">
            Descarga en un solo archivo el RUT, el certificado de Cámara de
            Comercio y los estados financieros aprobados.
          </p>
          <button
            class="btn btn--primario btn--compacto"
            type="button"
            @click="cuentaStore.descargarExpediente()"
          >
            <Icono nombre="descarga" :size="12" />
            Descargar expediente
          </button>
          <p class="panel-expediente__nota">
            Los documentos se firman digitalmente al generarse.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import EncabezadoEmpresa from '@/components/EncabezadoEmpresa.vue'
import Icono from '@shared/components/Icono.vue'
import { useCuentaStore } from '@shared/stores/cuenta'

const cuentaStore = useCuentaStore()

const empresa = computed(() => cuentaStore.empresa)
const usuario = computed(() => cuentaStore.usuario)
const documentos = computed(() => cuentaStore.documentos)

const aprobados = computed(
  () => documentos.value.filter((documento) => documento.estado === 'Aprobado').length
)

const correo = computed(() => cuentaStore.usuario.correo)

const celular = computed(() => {
  const numero = cuentaStore.usuario.celular ?? ''
  return numero
    ? `${numero.slice(0, 3)} ${numero.slice(3, 6)} ${numero.slice(6)}`
    : '—'
})
</script>
