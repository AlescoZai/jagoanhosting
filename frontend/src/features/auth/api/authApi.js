import api from '@/lib/axios'

export const loginRequest = (credentials) => api.post('/auth/login', credentials)
export const logoutRequest = () => api.post('/auth/logout')
export const getMeRequest = () => api.get('/auth/me')
