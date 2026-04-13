import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createResident, deleteResident, getResidents, updateResident } from '../api/residentsApi'

export const useResidentList = (page) => {
  return useQuery({
    queryKey: ['residents', page],
    queryFn: async () => {
      const { data } = await getResidents(page)
      return data
    },
  })
}

export const useCreateResident = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createResident,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['residents'] })
      toast.success('Penghuni berhasil ditambahkan.')
    },
  })
}

export const useUpdateResident = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }) => updateResident(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['residents'] })
      toast.success('Data penghuni berhasil diperbarui.')
    },
  })
}

export const useDeleteResident = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteResident,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['residents'] })
      toast.success('Penghuni berhasil dihapus.')
    },
    onError: (error) => {
      if (error.response?.status === 422) {
        toast.error('Penghuni tidak dapat dihapus karena masih menempati rumah.')
      } else {
        toast.error('Gagal menghapus penghuni.')
      }
    },
  })
}
