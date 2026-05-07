import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import CustomerLayout from './layouts/CustomerLayout'
import AdminLayout from './layouts/AdminLayout'

// Public Pages
import Home from './pages/public/Home'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Listings from './pages/public/Listings'
import RoomDetails from './pages/public/RoomDetails'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Customer Pages
import CustomerDashboard from './pages/customer/Dashboard'
import MyBookings from './pages/customer/MyBookings'
import PaymentPage from './pages/customer/PaymentPage'
import Notifications from './pages/customer/Notifications'
import Profile from './pages/customer/Profile'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import ManageRooms from './pages/admin/ManageRooms'
import BookingRequests from './pages/admin/BookingRequests'
import TenantManagement from './pages/admin/TenantManagement'
import PaymentsDashboard from './pages/admin/PaymentsDashboard'
import Analytics from './pages/admin/Analytics'

function ProtectedRoute({ children, allowedRole }) {
  const { isAuthenticated, isAdmin, isCustomer, loading } = useAuth()

  if (loading) return (
    <div className="min-h-screen bg-dark-200 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  if (!isAuthenticated()) return <Navigate to="/login" replace />

  if (allowedRole === 'ADMIN' && !isAdmin()) return <Navigate to="/customer/dashboard" replace />
  if (allowedRole === 'CUSTOMER' && !isCustomer()) return <Navigate to="/admin/dashboard" replace />

  return children
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Customer Routes */}
          <Route element={
            <ProtectedRoute allowedRole="CUSTOMER"><CustomerLayout /></ProtectedRoute>
          }>
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/bookings" element={<MyBookings />} />
            <Route path="/customer/payment/:bookingId" element={<PaymentPage />} />
            <Route path="/customer/notifications" element={<Notifications />} />
            <Route path="/customer/profile" element={<Profile />} />
          </Route>

          {/* Admin Routes */}
          <Route element={
            <ProtectedRoute allowedRole="ADMIN"><AdminLayout /></ProtectedRoute>
          }>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/rooms" element={<ManageRooms />} />
            <Route path="/admin/bookings" element={<BookingRequests />} />
            <Route path="/admin/tenants" element={<TenantManagement />} />
            <Route path="/admin/payments" element={<PaymentsDashboard />} />
            <Route path="/admin/analytics" element={<Analytics />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
