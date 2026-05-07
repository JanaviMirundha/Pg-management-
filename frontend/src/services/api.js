import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor: attach JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pg_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pg_token')
      localStorage.removeItem('pg_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ===== AUTH =====
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
}

// ===== ROOMS =====
export const roomAPI = {
  getAll: () => api.get('/rooms'),
  getAllAdmin: () => api.get('/rooms/all'),
  getById: (id) => api.get(`/rooms/${id}`),
  search: (params) => api.get('/rooms/search', { params }),
  create: (data) => api.post('/admin/rooms', data),
  update: (id, data) => api.put(`/admin/rooms/${id}`, data),
  delete: (id) => api.delete(`/admin/rooms/${id}`),
}

// ===== BOOKINGS =====
export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my'),
  getAllAdmin: (status) => api.get('/admin/bookings', { params: status ? { status } : {} }),
  approve: (id, remark) => api.put(`/admin/bookings/${id}/approve`, null, { params: { remark } }),
  reject: (id, remark) => api.put(`/admin/bookings/${id}/reject`, null, { params: { remark } }),
}

// ===== PAYMENTS =====
export const paymentAPI = {
  processPayment: (bookingId) => api.post(`/payments/${bookingId}`),
  getMyPayments: () => api.get('/payments/my'),
  getAllAdmin: () => api.get('/admin/payments'),
}

// ===== NOTIFICATIONS =====
export const notificationAPI = {
  getMyNotifications: () => api.get('/notifications/my'),
  markAllRead: () => api.post('/notifications/mark-read'),
  getUnreadCount: () => api.get('/notifications/unread-count'),
}

// ===== ADMIN =====
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  getTenants: () => api.get('/admin/tenants'),
  deleteTenant: (id) => api.delete(`/admin/tenants/${id}`),
  getAllFeedback: () => api.get('/feedback'),
}

export default api
