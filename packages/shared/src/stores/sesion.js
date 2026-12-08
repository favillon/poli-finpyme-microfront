// packages/shared/src/stores/sesion.js
// Estado de autenticación compartido. La orquestación con el dominio de
// empresa (iniciar/cerrar sesión demo) la realiza el Shell, no este store.

import { defineStore } from 'pinia'
import { sesionApi } from '../api/sesion'

export const useSesionStore = defineStore('sesion', {
  state: () => ({
    email: '',
    autenticada: false,
    codigoSolicitado: false,
    codigoDemo: '',
    enviando: false,
    error: null
  }),

  actions: {
    async solicitarCodigo(email) {
      try {
        this.enviando = true
        this.error = null

        const { data } = await sesionApi.solicitarCodigo(email)

        this.email = email
        this.codigoSolicitado = true
        this.codigoDemo = data.codigoDemo

        return true
      } catch (error) {
        this.error = error.message
        return false
      } finally {
        this.enviando = false
      }
    },

    async verificarCodigo(email, password, codigo) {
      try {
        this.enviando = true
        this.error = null

        const { data } = await sesionApi.verificarCodigo({
          email,
          password,
          codigo
        })

        this.autenticada = true
        this.email = data.email

        return true
      } catch (error) {
        this.error = error.message
        return false
      } finally {
        this.enviando = false
      }
    },

    cerrarSesion() {
      this.autenticada = false
      this.codigoSolicitado = false
      this.codigoDemo = ''
      this.error = null
    }
  }
})
