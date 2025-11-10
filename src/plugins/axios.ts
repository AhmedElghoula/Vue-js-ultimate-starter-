import axios from 'axios'

import { storage, TOKEN_KEY } from '@/utils/storage'
import { API_BASE_URL } from '@/utils/constants'
import type { App } from 'vue'

export const setupAxios = (app: App) => {
  axios.defaults.baseURL = API_BASE_URL

  // Request interceptor
  axios.interceptors.request.use(
    (config) => {
      const token = storage.get(TOKEN_KEY)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => {
      return Promise.reject(error)
    },
  )

  // Response interceptor
  axios.interceptors.response.use(
    (response) => {
      return response
    },
    (error) => {
      if (error.response?.status === 401) {
        storage.remove(TOKEN_KEY)
        window.location.href = '/login'
      }
      return Promise.reject(error)
    },
  )

  app.config.globalProperties.$axios = axios
}
