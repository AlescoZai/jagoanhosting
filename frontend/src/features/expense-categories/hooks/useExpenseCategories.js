import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  createExpenseCategory,
  deleteExpenseCategory,
  getExpenseCategories,
  updateExpenseCategory,
} from '../api/expenseCategoriesApi'

export const useExpenseCategoryList = () => {
  return useQuery({
    queryKey: ['expense-categories'],
    queryFn: async () => {
      const { data } = await getExpenseCategories()
      return data.data
    },
  })
}

export const useCreateExpenseCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createExpenseCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expense-categories'] })
      toast.success('Kategori berhasil ditambahkan.')
    },
  })
}

export const useUpdateExpenseCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateExpenseCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expense-categories'] })
      toast.success('Kategori berhasil diperbarui.')
    },
  })
}

export const useDeleteExpenseCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteExpenseCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expense-categories'] })
      toast.success('Kategori berhasil dihapus.')
    },
    onError: (error) => {
      if (error.response?.status === 422) {
        toast.error('Kategori tidak dapat dihapus karena masih digunakan oleh pengeluaran.')
      } else {
        toast.error('Gagal menghapus kategori.')
      }
    },
  })
}
