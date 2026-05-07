import React, { useEffect, useState } from 'react'
import { adminAPI } from '../../services/api'
import StatCard from '../../components/StatCard'
import LoadingSpinner from '../../components/LoadingSpinner'
import { BedDouble, Users, Clock, CheckCircle2, IndianRupee, BarChart3, TrendingUp, AlertCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e']

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminAPI.getDashboardStats()
      .then(res => setStats(res.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  const bookingData = [
    { name: 'Pending', value: stats?.pendingBookings || 0, color: '#f59e0b' },
    { name: 'Approved', value: stats?.approvedBookings || 0, color: '#10b981' },
  ]

  const roomData = [
    { name: 'Available', value: stats?.availableRooms || 0 },
    { name: 'Occupied', value: stats?.occupiedRooms || 0 },
  ]

  const monthlyData = [
    { month: 'Jan', revenue: 45000, bookings: 12 },
    { month: 'Feb', revenue: 52000, bookings: 15 },
    { month: 'Mar', revenue: 61000, bookings: 18 },
    { month: 'Apr', revenue: 58000, bookings: 16 },
    { month: 'May', revenue: 75000, bookings: 22 },
    { month: 'Jun', revenue: 82000, bookings: 25 },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Overview of your PG Management System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BedDouble} label="Total Rooms" value={stats?.totalRooms || 0} color="primary" trend="All PG rooms" />
        <StatCard icon={Users} label="Total Tenants" value={stats?.totalCustomers || 0} color="violet" trend="Registered customers" />
        <StatCard icon={Clock} label="Pending" value={stats?.pendingBookings || 0} color="amber" trend="Need attention" />
        <StatCard icon={IndianRupee} label="Revenue" value={`₹${Number(stats?.totalRevenue || 0).toLocaleString('en-IN')}`} color="green" trend="Total collected" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 -mt-4">
        <StatCard icon={CheckCircle2} label="Available Rooms" value={stats?.availableRooms || 0} color="green" />
        <StatCard icon={AlertCircle} label="Occupied Rooms" value={stats?.occupiedRooms || 0} color="rose" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Chart */}
        <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-1">Monthly Revenue</h2>
          <p className="text-gray-400 text-xs mb-4">Revenue trend over last 6 months</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Status Pie */}
        <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-1">Room Status</h2>
          <p className="text-gray-400 text-xs mb-4">Available vs Occupied rooms</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={roomData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                {roomData.map((entry, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend formatter={(value) => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{value}</span>} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Booking Summary */}
      <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold mb-4">Booking Overview</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Approved', value: stats?.approvedBookings || 0, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { label: 'Pending', value: stats?.pendingBookings || 0, color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { label: 'Total Rooms', value: stats?.totalRooms || 0, color: 'text-primary-400', bg: 'bg-primary-500/10' },
            { label: 'Customers', value: stats?.totalCustomers || 0, color: 'text-violet-400', bg: 'bg-violet-500/10' },
          ].map((item, i) => (
            <div key={i} className={`${item.bg} rounded-xl p-4 text-center`}>
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-gray-400 text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
