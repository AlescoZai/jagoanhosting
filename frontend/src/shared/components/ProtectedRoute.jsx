import { Navigate } from 'react-router-dom'
import { getToken } from '@/shared/hooks/useAuthStore'
import { useMe } from '@/features/auth/hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const token = getToken()
  const { isLoading, isError } = useMe()

  if (!token) return <Navigate to="/login" replace />
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-foreground border-t-transparent" />
      </div>
    )
  }
  if (isError) return <Navigate to="/login" replace />

  return children
}
