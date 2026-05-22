import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const register = (data) => api.post('/auth/register', data)
export const login = (data) => api.post('/auth/login', data)
export const getLeaderboard = (bookId) => api.get(`/progress/leaderboard/${bookId}`)
export const getMyProgress = (bookId) => api.get(`/progress/me/${bookId}`)
export const updateProgress = (data) => api.put('/progress', data)
