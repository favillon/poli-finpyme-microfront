import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'credito',
      filename: 'remoteEntry.js',
      exposes: {
        './CreditosView': './src/views/CreditosView.vue'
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
  server: { port: 5003, strictPort: true, cors: true },
  preview: {
    port: 5003,
    strictPort: true,
    cors: true,
    headers: { 'Access-Control-Allow-Origin': '*' }
  },
  build: { target: 'esnext' }
})
