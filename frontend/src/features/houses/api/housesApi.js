import api from '@/lib/axios'

export const getHouses = (page = 1) => api.get('/houses', { params: { page } })
export const createHouse = (data) => api.post('/houses', data)
export const updateHouse = (id, data) => api.patch(`/houses/${id}`, data)
export const deleteHouse = (id) => api.delete(`/houses/${id}`)

export const assignResident = (houseId, data) => api.post(`/houses/${houseId}/residents`, data)
export const endResidency = (houseId, houseResidentId) =>
  api.patch(`/houses/${houseId}/residents/${houseResidentId}`)
export const getHouseHistory = (houseId, page = 1) =>
  api.get(`/houses/${houseId}/history`, { params: { page } })

export const getResidentsForSelect = () => api.get('/residents/select')
