import axios from 'axios'

/**
 * Base Axios client for the clinical portal.
 * - Attaches auth token (from localStorage) on every request
 * - Centralizes error handling / 401 redirect
 * - Easy to swap baseURL via Vite env
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15_000,
})

// Request interceptor – attach bearer token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor – global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired / invalid – clear and redirect to login
      localStorage.removeItem('access_token')
      // In a real app you would navigate to /login
      console.warn('[api] Unauthorized – redirecting to login')
    }
    return Promise.reject(error)
  },
)

export default apiClient
