import api from '@/lib/axios'

export const getResidents = (page = 1) => api.get('/residents', { params: { page } })

export const createResident = (formData) =>
  api.post('/residents', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

export const updateResident = (id, formData) =>
  api.post(`/residents/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

export const deleteResident = (id) => api.delete(`/residents/${id}`)
