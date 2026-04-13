import api from '@/lib/axios'

export const getDashboardSummary = (year) => api.get('/dashboard/summary', { params: { year } })
export const getDashboardDetail = (month, year) =>
  api.get('/dashboard/detail', { params: { month, year } })
