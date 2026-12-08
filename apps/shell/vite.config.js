import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

const remoto = (nombre, puerto) =>
  process.env[`VITE_REMOTE_${nombre.toUpperCase()}`] ??
  `http://localhost:${puerto}/assets/remoteEntry.js`

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'shell',
      remotes: {
        onboarding: remoto('onboarding', 5001),
        solicitud: remoto('solicitud', 5002),
        credito: remoto('credito', 5003),
        pagos: remoto('pagos', 5004),
        cuenta: remoto('cuenta', 5005)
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
  server: {
    port: 5000,
    strictPort: true
  },
  build: {
    target: 'esnext'
  }
})
