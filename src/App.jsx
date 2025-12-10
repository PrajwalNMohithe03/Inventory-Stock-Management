import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { Dashboard } from './pages/Dashboard'
import { ProductList } from './pages/ProductList'
import { AddProduct } from './pages/AddProduct'
import { UpdateProduct } from './pages/UpdateProduct'
import { StockUpdate } from './pages/StockUpdate'
import { LowStockAlerts } from './pages/LowStockAlerts'
import { Home } from './pages/Home'
import { AdminPortal, CustomerPortal, DealerPortal } from './pages/RolePortal'

const roleAll = ['Admin', 'Dealer', 'Customer']

const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Home />} />
      <Route path="/admin" element={<AdminPortal />} />
      <Route path="/dealer" element={<DealerPortal />} />
      <Route path="/customer" element={<CustomerPortal />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute roles={roleAll}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute roles={roleAll}>
            <ProductList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products/add"
        element={
          <ProtectedRoute roles={['Admin']}>
            <AddProduct />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products/:productId/edit"
        element={
          <ProtectedRoute roles={['Admin']}>
            <UpdateProduct />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stock"
        element={
          <ProtectedRoute roles={['Dealer']}>
            <StockUpdate />
          </ProtectedRoute>
        }
      />
      <Route
        path="/alerts"
        element={
          <ProtectedRoute roles={['Admin']}>
            <LowStockAlerts />
          </ProtectedRoute>
        }
      />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default App 
