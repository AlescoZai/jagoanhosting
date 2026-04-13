import { useQuery } from '@tanstack/react-query'
import { getDashboardDetail, getDashboardSummary } from '../api/dashboardApi'

export const useDashboardSummary = (year) => {
  return useQuery({
    queryKey: ['dashboard-summary', year],
    queryFn: async () => {
      const { data } = await getDashboardSummary(year)
      return data.data
    },
    enabled: !!year,
  })
}

export const useDashboardDetail = (month, year) => {
  return useQuery({
    queryKey: ['dashboard-detail', month, year],
    queryFn: async () => {
      const { data } = await getDashboardDetail(month, year)
      return data.data
    },
    enabled: !!month && !!year,
  })
}
