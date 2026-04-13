import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  assignResident,
  createHouse,
  deleteHouse,
  endResidency,
  getHouseHistory,
  getHouses,
  getResidentsForSelect,
  updateHouse,
} from '../api/housesApi'

export const useHouseList = (page) => {
  return useQuery({
    queryKey: ['houses', page],
    queryFn: async () => {
      const { data } = await getHouses(page)
      return data
    },
  })
}

export const useResidentsForSelect = () => {
  return useQuery({
    queryKey: ['residents-select'],
    queryFn: async () => {
      const { data } = await getResidentsForSelect()
      return data.data
    },
  })
}

export const useHouseHistory = (houseId, page, enabled = false) => {
  return useQuery({
    queryKey: ['house-history', houseId, page],
    queryFn: async () => {
      const { data } = await getHouseHistory(houseId, page)
      return data
    },
    enabled: !!houseId && enabled,
  })
}

export const useCreateHouse = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createHouse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['houses'] })
      toast.success('Rumah berhasil ditambahkan.')
    },
  })
}

export const useUpdateHouse = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateHouse(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['houses'] })
      toast.success('Data rumah berhasil diperbarui.')
    },
  })
}

export const useDeleteHouse = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteHouse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['houses'] })
      toast.success('Rumah berhasil dihapus.')
    },
    onError: (error) => {
      if (error.response?.status === 422) {
        toast.error('Rumah tidak dapat dihapus karena masih ditempati.')
      } else {
        toast.error('Gagal menghapus rumah.')
      }
    },
  })
}

export const useAssignResident = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ houseId, data }) => assignResident(houseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['houses'] })
      toast.success('Penghuni berhasil ditambahkan ke rumah.')
    },
    onError: (error) => {
      const msg = error.response?.data?.message ?? ''
      if (msg.includes('already an active occupant')) {
        toast.error('Penghuni sudah aktif menempati rumah ini.')
      } else if (msg.includes('already has an active head')) {
        toast.error('Rumah sudah memiliki kepala keluarga aktif. Akhiri terlebih dahulu.')
      } else {
        toast.error('Gagal menambahkan penghuni.')
      }
    },
  })
}

export const useEndResidency = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ houseId, houseResidentId }) => endResidency(houseId, houseResidentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['houses'] })
      queryClient.invalidateQueries({ queryKey: ['house-history'] })
      toast.success('Hunian berhasil diakhiri.')
    },
    onError: (error) => {
      const msg = error.response?.data?.message ?? ''
      if (msg.includes('already been ended')) {
        toast.error('Hunian ini sudah pernah diakhiri sebelumnya.')
      } else {
        toast.error('Gagal mengakhiri hunian.')
      }
    },
  })
}
