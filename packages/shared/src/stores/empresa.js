/*
Este Store implementa el principio de Flux donde el estado se centraliza y las vistas solamente
consumen información o despachan acciones.
*/

// dominios/empresa/store.js

import { defineStore } from 'pinia'
import { empresaApi } from '../api/empresa'

export const useEmpresaStore = defineStore('empresa', {
  state: () => ({
    empresa: null,
    estado: 'Borrador',
    loading: false,
    error: null
  }),

  getters: {
    empresaVerificada: (state) => state.estado === 'Verificada'
  },

  actions: {
    async registrarEmpresa(datos) {
      try {
        this.loading = true
        this.error = null

        const response = await empresaApi.registrar(datos)

        this.empresa = response.data
        this.estado = 'En verificación'
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    // Acción de apoyo para la demo: simula la verificación hecha por el backend.
    setVerificada() {
      if (!this.empresa) {
        this.error = 'Primero debe registrar la empresa'
        return false
      }

      this.estado = 'Verificada'
      return true
    },

    // Atajo de la demo: el login reconstruye una empresa ya verificada.
    iniciarSesionDemo(email) {
      this.empresa = {
        id: 'emp-demo-001',
        nombreRepresentante: 'Carlos Mendoza Villamil',
        nit: '901.458.210-4',
        razonSocial: 'Ferretería El Progreso S.A.S',
        email,
        celular: '3001234567'
      }
      this.estado = 'Verificada'
      this.loading = false
      this.error = null
    },

    reiniciar() {
      this.empresa = null
      this.estado = 'Borrador'
      this.loading = false
      this.error = null
    }
  }
})
