import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookingAPI, notificationAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import StatCard from '../../components/StatCard'
import LoadingSpinner from '../../components/LoadingSpinner'
import { BookOpen, Bell, CheckCircle2, Clock, XCircle, ArrowRight, Building2, CreditCard } from 'lucide-react'

export default function CustomerDashboard() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      bookingAPI.getMyBookings(),
      notificationAPI.getMyNotifications(),
    ]).then(([bRes, nRes]) => {
      setBookings(bRes.data)
      setNotifications(nRes.data.slice(0, 5))
    }).finally(() => setLoading(false))
  }, [])

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'PENDING').length,
    approved: bookings.filter(b => b.status === 'APPROVED').length,
    rejected: bookings.filter(b => b.status === 'REJECTED').length,
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary-900/40 to-purple-900/20 border border-primary-500/20 rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-white mb-1">Welcome back, {user?.name}! 👋</h1>
        <p className="text-gray-400">Here's a summary of your PG journey.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Total Bookings" value={stats.total} color="primary" />
        <StatCard icon={Clock} label="Pending" value={stats.pending} color="amber" />
        <StatCard icon={CheckCircle2} label="Approved" value={stats.approved} color="green" />
        <StatCard icon={XCircle} label="Rejected" value={stats.rejected} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
          <div className="section-header">
            <h2 className="text-lg font-bold text-white">Recent Bookings</h2>
            <Link to="/customer/bookings" className="text-primary-400 hover:text-primary-300 text-sm flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          {bookings.length === 0 ? (
            <div className="text-center py-10">
              <Building2 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No bookings yet</p>
              <Link to="/listings" className="btn-primary mt-4 inline-flex text-sm py-2 px-4">Browse Rooms</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.slice(0, 4).map(b => (
                <div key={b.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary-500/20 rounded-lg flex items-center justify-center">
                      <Building2 size={16} className="text-primary-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium line-clamp-1 max-w-[150px]">{b.roomTitle}</p>
                      <p className="text-gray-500 text-xs">{b.roomLocation}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`badge-${b.status.toLowerCase()} badge text-xs`}>{b.status}</span>
                    {b.status === 'APPROVED' && (
                      <Link to={`/customer/payment/${b.id}`} className="block mt-1 text-xs text-emerald-400 hover:text-emerald-300">
                        Pay Now →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
          <div className="section-header">
            <h2 className="text-lg font-bold text-white">Notifications</h2>
            <Link to="/customer/notifications" className="text-primary-400 hover:text-primary-300 text-sm flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          {notifications.length === 0 ? (
            <div className="text-center py-10">
              <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No notifications yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map(n => (
                <div key={n.id} className={`p-3 rounded-xl border transition-colors ${!n.isRead ? 'bg-primary-500/5 border-primary-500/20' : 'bg-white/5 border-white/5'}`}>
                  <div className="flex items-start gap-2">
                    {!n.isRead && <div className="w-2 h-2 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />}
                    <div>
                      <p className="text-white text-sm font-medium">{n.title}</p>
                      <p className="text-gray-400 text-xs mt-0.5 leading-relaxed line-clamp-2">{n.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/listings', icon: Building2, label: 'Browse Rooms', color: 'from-primary-500 to-primary-700' },
          { to: '/customer/bookings', icon: BookOpen, label: 'My Bookings', color: 'from-emerald-500 to-emerald-700' },
          { to: '/customer/notifications', icon: Bell, label: 'Notifications', color: 'from-amber-500 to-amber-700' },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <Link key={i} to={item.to} className={`bg-gradient-to-br ${item.color} rounded-2xl p-5 flex items-center gap-4 hover:opacity-90 transition-all hover:-translate-y-0.5 shadow-card`}>
              <Icon className="w-8 h-8 text-white" />
              <span className="text-white font-semibold">{item.label}</span>
              <ArrowRight size={16} className="text-white/70 ml-auto" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
