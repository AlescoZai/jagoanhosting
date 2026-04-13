import api from '@/lib/axios'

export const getExpenseCategories = () => api.get('/expense-categories')
export const createExpenseCategory = (data) => api.post('/expense-categories', data)
export const updateExpenseCategory = (id, data) => api.patch(`/expense-categories/${id}`, data)
export const deleteExpenseCategory = (id) => api.delete(`/expense-categories/${id}`)
