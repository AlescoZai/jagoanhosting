import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  deletePayment,
  generatePayments,
  getPayments,
  markPaid,
  yearlyCleaningPayment,
} from '../api/paymentsApi'

export const usePaymentList = (params) => {
  return useQuery({
    queryKey: ['payments', params],
    queryFn: async () => {
      const { data } = await getPayments(params)
      return data
    },
  })
}

export const useGeneratePayments = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: generatePayments,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
      toast.success(`${res.data.generated} tagihan dibuat, ${res.data.skipped} sudah ada.`)
    },
    onError: () => toast.error('Gagal membuat tagihan.'),
  })
}

export const useMarkPaid = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: markPaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
      toast.success('Tagihan berhasil ditandai lunas.')
    },
    onError: (error) => {
      if (error.response?.status === 422) {
        toast.error('Tagihan sudah ditandai lunas sebelumnya.')
      } else {
        toast.error('Gagal memproses pembayaran.')
      }
    },
  })
}

export const useYearlyCleaningPayment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: yearlyCleaningPayment,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
      toast.success(`${res.data.paid} iuran kebersihan berhasil dilunasi.`)
    },
    onError: (error) => {
      if (error.response?.status === 422) {
        toast.error('Tidak ada kepala keluarga aktif di rumah ini.')
      } else {
        toast.error('Gagal memproses pembayaran kebersihan tahunan.')
      }
    },
  })
}

export const useDeletePayment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deletePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
      toast.success('Tagihan berhasil dihapus.')
    },
    onError: () => toast.error('Gagal menghapus tagihan.'),
  })
}
