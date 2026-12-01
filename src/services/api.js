import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://localhost:7045/api/Recipe',
  headers: {
    Accept: 'application/json',
  },
})

export default api
