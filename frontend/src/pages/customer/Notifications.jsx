import React, { useEffect, useState } from 'react'
import { notificationAPI } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { Bell, CheckCheck } from 'lucide-react'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchNotifications = () => {
    notificationAPI.getMyNotifications()
      .then(res => setNotifications(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchNotifications() }, [])

  const handleMarkAllRead = async () => {
    try {
      await notificationAPI.markAllRead()
      setNotifications(n => n.map(item => ({ ...item, isRead: true })))
      toast.success('All notifications marked as read')
    } catch { toast.error('Failed to mark notifications') }
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">{unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={handleMarkAllRead} className="btn-secondary text-sm py-2 px-4">
            <CheckCheck size={16} /> Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-20">
          <Bell className="w-14 h-14 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map(n => (
            <div key={n.id} className={`glass-card-dark border rounded-xl p-5 transition-all ${!n.isRead ? 'border-primary-500/30 bg-primary-500/5' : 'border-white/5'}`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${!n.isRead ? 'bg-primary-500/20' : 'bg-white/5'}`}>
                  <Bell size={18} className={!n.isRead ? 'text-primary-400' : 'text-gray-400'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-white font-semibold text-sm">{n.title}</h3>
                    {!n.isRead && <div className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />}
                  </div>
                  <p className="text-gray-300 text-sm mt-1 leading-relaxed">{n.message}</p>
                  <p className="text-gray-500 text-xs mt-2">
                    {n.createdAt ? new Date(n.createdAt).toLocaleString('en-IN') : 'Recently'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
