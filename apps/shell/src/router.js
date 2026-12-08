/*
Shell de FinPyme.
Este router vive en el contenedor y carga cada vista desde su microfrontend
remoto mediante Module Federation. La guardia global consulta el estado
compartido (sesión + empresa verificada) expuesto por el paquete @shared.
*/

import { createRouter, createWebHistory } from 'vue-router'
import { useEmpresaStore } from '@shared/stores/empresa'
import { useSesionStore } from '@shared/stores/sesion'
import PublicLayout from './layouts/PublicLayout.vue'
import AppLayout from './layouts/AppLayout.vue'
import LoginView from './views/LoginView.vue'

// --- Microfrontends remotos (Module Federation) ---------------------------
const RegistroView = () => import('onboarding/RegistroView')

const InicioView = () => import('cuenta/InicioView')
const DocumentosView = () => import('cuenta/DocumentosView')
const PerfilView = () => import('cuenta/PerfilView')

const CreditosView = () => import('credito/CreditosView')

const PagosPseView = () => import('pagos/PagosPseView')

const NegocioView = () => import('solicitud/NegocioView')
const SolicitudCreditoView = () => import('solicitud/SolicitudCreditoView')
const DocumentosSolicitudView = () => import('solicitud/DocumentosSolicitudView')
const FirmaView = () => import('solicitud/FirmaView')
const EstadoSolicitudView = () => import('solicitud/EstadoSolicitud')

const router = createRouter({
  history: createWebHistory(),

  routes: [
    // Zona pública
    {
      path: '/',
      component: PublicLayout,
      children: [
        { path: '', name: 'login', component: LoginView },
        { path: 'login', redirect: '/' },
        {
          path: 'registro',
          name: 'registro',
          component: RegistroView
        }
      ]
    },

    // Zona autenticada (sidebar + topbar de cuenta)
    {
      path: '/',
      component: AppLayout,
      meta: { requiereSesion: true },
      children: [
        {
          path: 'inicio',
          name: 'inicio',
          component: InicioView
        },
        {
          path: 'creditos',
          name: 'creditos',
          component: CreditosView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'pagos',
          name: 'pagos',
          component: PagosPseView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'documentos',
          name: 'documentos',
          component: DocumentosView
        },
        {
          path: 'perfil',
          name: 'perfil',
          component: PerfilView
        },
        {
          path: 'solicitud',
          redirect: '/solicitud/negocio'
        },
        {
          path: 'solicitud/negocio',
          name: 'solicitud-negocio',
          component: NegocioView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'solicitud/monto',
          name: 'solicitud-monto',
          component: SolicitudCreditoView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'solicitud/documentos',
          name: 'solicitud-documentos',
          component: DocumentosSolicitudView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'solicitud/firma',
          name: 'solicitud-firma',
          component: FirmaView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        },
        {
          path: 'solicitud/estado',
          name: 'solicitud-estado',
          component: EstadoSolicitudView,
          meta: { requiereSesion: true, requiereEmpresaVerificada: true }
        }
      ]
    },

    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

router.beforeEach((to) => {
  const empresaStore = useEmpresaStore()

  if (to.meta.requiereSesion) {
    const sesionStore = useSesionStore()

    if (!sesionStore.autenticada && !empresaStore.empresaVerificada) {
      return '/'
    }
  }

  // Regla de la Entrega I: solo una empresa verificada accede al crédito.
  if (to.meta.requiereEmpresaVerificada && !empresaStore.empresaVerificada) {
    return empresaStore.empresa ? '/inicio' : '/'
  }
})

export default router
