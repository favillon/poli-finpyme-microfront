# FinPyme · Frontend (microfrontends)

Evolución del frontend de FinPyme desde una SPA monolítica hacia una arquitectura
de **microfrontends** con **Vue 3**, **Pinia** y **Module Federation**
(`@originjs/vite-plugin-federation`) sobre **Vite 6**.

**Repositorio:** <https://github.com/favillon/poli-finpyme-microfront>

```
Usuario → Shell (contenedor)
             ├─ MFE onboarding  (:5001)  Registro y verificación de empresa
             ├─ MFE solicitud   (:5002)  Wizard de solicitud de crédito
             ├─ MFE credito     (:5003)  Gestión de créditos y amortización
             ├─ MFE pagos       (:5004)  Pagos PSE y conciliación
             └─ MFE cuenta      (:5005)  Inicio, perfil y documentos

@finpyme/shared  →  contrato de estado (stores), design system, utils y bus de eventos
```

El **Shell** es el único punto de acceso: autentica (OTP/2FA), registra las rutas,
aplica las guardias de acceso y carga cada vista remota de forma diferida desde su
`remoteEntry.js`. El estado global se centraliza en `packages/shared` y la
comunicación entre dominios se realiza con un bus de eventos, de modo que un
microfrontend no importa la implementación interna de otro.

## Requisitos

- Node.js 18 o superior (probado con Node 24)
- pnpm 8 o superior (workspaces)

## Instalación

```bash
pnpm install
```

## Ejecutar en desarrollo

```bash
pnpm dev
```

`pnpm dev` compila los microfrontends (`vite build`) y luego levanta, en paralelo,
las cinco previsualizaciones y el Shell con Vite:

| Aplicación | URL |
|---|---|
| Shell (contenedor) | <http://localhost:5000> |
| MFE onboarding | <http://localhost:5001> |
| MFE solicitud | <http://localhost:5002> |
| MFE crédito | <http://localhost:5003> |
| MFE pagos | <http://localhost:5004> |
| MFE cuenta | <http://localhost:5005> |

> Los remotos se sirven desde su build (`vite preview`); el Shell corre en modo
> desarrollo (`vite dev`). Es la configuración recomendada por el plugin de
> federación. Cada MFE también puede ejecutarse de forma aislada con
> `pnpm --filter @finpyme/mfe-<dominio> run dev`.

### Scripts

| Comando | Descripción |
|---|---|
| `pnpm dev` | Compila remotos y levanta Shell + MFEs |
| `pnpm dev:shell` | Solo el Shell (asume remotos compilados y sirviéndose) |
| `pnpm dev:onboarding` … `pnpm dev:cuenta` | Sirve un MFE compilado |
| `pnpm build:remotes` | Compila los cinco MFEs |
| `pnpm build` | Compila remotos y Shell |
| `pnpm clean` | Borra los `dist/` generados |

## Credenciales de la demo

No hay backend real: el mock acepta cualquier correo válido y una contraseña de
6+ caracteres. El código 2FA es siempre **123456** y se muestra en pantalla.

## Rutas

| Ruta | Vista | Microfrontend |
|---|---|---|
| `/` | Login + verificación 2FA | Shell |
| `/registro` | Registro empresarial (5 pasos) | onboarding |
| `/inicio` | Resumen general de la cuenta | cuenta |
| `/creditos` | Portafolio, amortización y certificados | credito |
| `/pagos` | Pagos PSE y conciliación fiscal | pagos |
| `/documentos` | Documentos y datos de la empresa | cuenta |
| `/perfil` | Perfil y preferencias | cuenta |
| `/solicitud` | Redirige al paso 1 | solicitud |
| `/solicitud/negocio` | Paso 1: perfil del negocio | solicitud |
| `/solicitud/monto` | Paso 2: monto y plazo | solicitud |
| `/solicitud/documentos` | Paso 3: documentación | solicitud |
| `/solicitud/firma` | Paso 4: confirmación y firma | solicitud |
| `/solicitud/estado` | Estado de la solicitud | solicitud |

## Estructura del repositorio

```
finpyme-front/
├── pnpm-workspace.yaml
├── package.json                    # dependencias y scripts raíz
├── .env                            # VITE_API_URL / VITE_USE_MOCK (compartido)
├── apps/
│   └── shell/                      # contenedor (host)
│       ├── vite.config.js          # remotes + shared singletons
│       └── src/
│           ├── main.js             # createApp + Pinia + Router
│           ├── router.js           # rutas y carga dinámica de remotos
│           ├── layouts/            # PublicLayout, AppLayout
│           ├── views/LoginView.vue # autenticación (propia del Shell)
│           └── components/         # topbar, sidebar, OTP, búsqueda…
├── mfes/
│   ├── onboarding/                 # empresa: registro y verificación
│   ├── solicitud/                  # wizard de solicitud
│   ├── credito/                    # gestión de créditos
│   ├── pagos/                      # pagos PSE
│   └── cuenta/                     # inicio, documentos y perfil
└── packages/
    └── shared/src/
        ├── stores/                 # contrato de estado (Pinia)
        ├── api/                    # axios + mocks (sesión, empresa)
        ├── components/             # design system (Icono, CampoFormulario…)
        ├── composables/            # validaciones e inactividad
        ├── utils/                  # formato y descargas (PDF/CSV/XML)
        ├── bus.js                  # bus de eventos (singleton global)
        └── styles/style.css        # tokens y estilos base
```

Cada MFE expone sus vistas en su `vite.config.js`:

```js
// mfes/credito/vite.config.js
federation({
  name: 'credito',
  filename: 'remoteEntry.js',
  exposes: { './CreditosView': './src/views/CreditosView.vue' },
  shared: ['vue', 'vue-router', 'pinia']
})
```

y el Shell las consume de forma diferida:

```js
// apps/shell/src/router.js
const CreditosView = () => import('credito/CreditosView')
```

`vue`, `vue-router` y `pinia` se comparten como **singletons** para evitar
duplicación de dependencias y garantizar una única instancia de Pinia.

## Comunicación entre dominios

El bus de eventos (`packages/shared/src/bus.js`) se apoya en un singleton de
`globalThis` para cruzar los bundles federados:

```js
// MFE pagos publica
bus.emit('finpyme:pago-realizado', { titulo, texto })

// Shell escucha y actualiza el estado global de cuenta
bus.on('finpyme:pago-realizado', ({ titulo, texto }) => {
  cuentaStore.notificar(titulo, texto)
})
```

## Build de producción

```bash
pnpm build
```

Cada aplicación genera su propio `dist/` y se publica por separado. Las URLs de
los remotos pueden sobreescribirse con variables de entorno al compilar el Shell:

```env
VITE_REMOTE_ONBOARDING=https://onboarding.finpyme.example/assets/remoteEntry.js
VITE_REMOTE_SOLICITUD=https://solicitud.finpyme.example/assets/remoteEntry.js
VITE_REMOTE_CREDITO=https://credito.finpyme.example/assets/remoteEntry.js
VITE_REMOTE_PAGOS=https://pagos.finpyme.example/assets/remoteEntry.js
VITE_REMOTE_CUENTA=https://cuenta.finpyme.example/assets/remoteEntry.js
```

> **Despliegue:** como todas las apps usan `createWebHistory`, el hosting debe
> devolver `index.html` ante rutas desconocidas (S3 + CloudFront: *custom error
> response* 403/404 → `/index.html`). La automatización con GitHub Actions y los
> servicios AWS se plantean como evolución del despliegue.

## Backend

La URL se toma del `.env` de la raíz (Vite usa `envDir` apuntando a la raíz del
monorepo desde cada app):

```env
VITE_API_URL=http://localhost:8000
VITE_USE_MOCK=true
```

- `VITE_USE_MOCK=true` → respuestas mock en memoria (no requiere backend).
- `VITE_USE_MOCK=false` → peticiones HTTP reales a `VITE_API_URL`.

La contraseña viaja al backend pero **nunca** se devuelve ni se guarda en el
store: la capa `api/` la descarta de la respuesta.

## Documento de arquitectura

El archivo `finpyme-microfront.docx` describe la evolución arquitectónica. Fue
actualizado para reflejar el prototipo implementado: dominio de **cuenta**,
**reportes y analítica** marcado como proyectado, frontera de autenticación
(Shell), diagrama de arquitectura y fragmentos de código reales (carga dinámica
y bus de eventos).

## Capturas

Las capturas de la aplicación están en `docs/`. El diagrama de arquitectura es
`docs/diagrama-arquitectura.png`.
