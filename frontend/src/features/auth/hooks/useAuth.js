import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { loginRequest, logoutRequest, getMeRequest } from '../api/authApi'
import { getToken, setToken, removeToken } from '@/shared/hooks/useAuthStore'

export const useMe = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const { data } = await getMeRequest()
      return data.data
    },
    enabled: !!getToken(),
    retry: false,
  })
}

export const useLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: loginRequest,
    onSuccess: (response, variables) => {
      const { token } = response.data.data
      setToken(token, variables.remember)
      queryClient.invalidateQueries({ queryKey: ['me'] })
    },
  })
}

export const useLogout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logoutRequest,
    onSettled: () => {
      removeToken()
      queryClient.clear()
      window.location.href = '/login'
    },
  })
}
