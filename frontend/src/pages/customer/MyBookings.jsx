import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookingAPI } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import { Building2, Calendar, MapPin, IndianRupee, CheckCircle2, Clock, XCircle, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

const statusConfig = {
  PENDING: { cls: 'badge-pending', icon: Clock, label: 'Pending', tip: 'Awaiting admin approval' },
  APPROVED: { cls: 'badge-approved', icon: CheckCircle2, label: 'Approved', tip: 'You can proceed to payment' },
  REJECTED: { cls: 'badge-rejected', icon: XCircle, label: 'Rejected', tip: 'Request was declined' },
  CANCELLED: { cls: 'badge bg-gray-500/20 text-gray-400 border-gray-500/30', icon: XCircle, label: 'Cancelled', tip: 'Booking cancelled' },
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')

  useEffect(() => {
    bookingAPI.getMyBookings()
      .then(res => setBookings(res.data))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'ALL' ? bookings : bookings.filter(b => b.status === filter)

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">Track all your room booking requests</p>
        </div>
        <Link to="/listings" className="btn-primary text-sm py-2 px-4">+ New Booking</Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${filter === s ? 'bg-primary-600 text-white border-primary-500' : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'}`}>
            {s === 'ALL' ? 'All Bookings' : s.charAt(0) + s.slice(1).toLowerCase()}
            <span className="ml-1.5 text-xs opacity-70">({s === 'ALL' ? bookings.length : bookings.filter(b => b.status === s).length})</span>
          </button>
        ))}
      </div>

      {/* Bookings */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Building2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-2">No bookings found</p>
          <Link to="/listings" className="btn-primary inline-flex mt-2">Browse Rooms</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(booking => {
            const sc = statusConfig[booking.status] || statusConfig.PENDING
            const StatusIcon = sc.icon
            return (
              <div key={booking.id} className="glass-card-dark border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-all">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Room Image */}
                  <div className="w-full sm:w-32 h-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={booking.roomImageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'}
                      alt={booking.roomTitle} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-white font-semibold text-lg">{booking.roomTitle}</h3>
                      <span className={sc.cls}>{booking.status}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-sm mt-1 mb-3">
                      <MapPin size={13} />{booking.roomLocation}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Calendar size={13} />
                        <span>In: {booking.checkInDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Calendar size={13} />
                        <span>Out: {booking.checkOutDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-300 font-medium">
                        <IndianRupee size={13} />
                        <span>₹{Number(booking.roomPrice).toLocaleString('en-IN')}/mo</span>
                      </div>
                    </div>

                    {booking.adminRemark && (
                      <div className="mt-3 bg-white/5 rounded-lg px-3 py-2 text-xs text-gray-300">
                        <span className="text-gray-500">Admin note: </span>{booking.adminRemark}
                      </div>
                    )}
                  </div>

                  {/* Action */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 flex-shrink-0">
                    <div className="text-xs text-gray-500">#{booking.id}</div>
                    {booking.status === 'APPROVED' && (
                      <Link to={`/customer/payment/${booking.id}`} className="btn-primary text-xs py-2 px-3">
                        <CreditCard size={13} /> Pay Now
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
