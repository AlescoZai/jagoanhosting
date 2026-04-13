import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from '@/shared/components/GuestRoute'
import ProtectedRoute from '@/shared/components/ProtectedRoute'
import AppLayout from '@/shared/components/AppLayout'
import LoginPage from '@/features/auth/pages/LoginPage'
import ResidentsPage from '@/features/residents/pages/ResidentsPage'
import HousesPage from '@/features/houses/pages/HousesPage'
import ExpenseCategoriesPage from '@/features/expense-categories/pages/ExpenseCategoriesPage'
import ExpensesPage from '@/features/expenses/pages/ExpensesPage'
import PaymentsPage from '@/features/payments/pages/PaymentsPage'
import DashboardPage from '@/features/dashboard/pages/DashboardPage'

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/residents" element={<ResidentsPage />} />
        <Route path="/houses" element={<HousesPage />} />
        <Route path="/expense-categories" element={<ExpenseCategoriesPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
