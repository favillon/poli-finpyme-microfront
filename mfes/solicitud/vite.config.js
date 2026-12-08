import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'solicitud',
      filename: 'remoteEntry.js',
      exposes: {
        './NegocioView': './src/views/NegocioView.vue',
        './SolicitudCreditoView': './src/views/SolicitudCreditoView.vue',
        './DocumentosSolicitudView': './src/views/DocumentosSolicitudView.vue',
        './FirmaView': './src/views/FirmaView.vue',
        './EstadoSolicitud': './src/views/EstadoSolicitud.vue'
      },
      shared: ['vue', 'vue-router', 'pinia']
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@shared': fileURLToPath(new URL('../../packages/shared/src', import.meta.url))
    }
  },
  envDir: fileURLToPath(new URL('../../', import.meta.url)),
  server: { port: 5002, strictPort: true, cors: true },
  preview: {
    port: 5002,
    strictPort: true,
    cors: true,
    headers: { 'Access-Control-Allow-Origin': '*' }
  },
  build: { target: 'esnext' }
})
