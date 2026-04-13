import api from '@/lib/axios'

export const getPayments = (params = {}) => api.get('/payments', { params })
export const generatePayments = (data) => api.post('/payments/generate', data)
export const markPaid = (id) => api.post(`/payments/${id}/mark-paid`)
export const yearlyCleaningPayment = (houseId) =>
  api.post('/payments/yearly-cleaning', { house_id: houseId })
export const deletePayment = (id) => api.delete(`/payments/${id}`)
