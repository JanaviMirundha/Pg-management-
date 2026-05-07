import React, { useEffect, useState } from 'react'
import { bookingAPI } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { CheckCircle2, XCircle, MapPin, Calendar, User, Building2, ChevronDown } from 'lucide-react'

export default function BookingRequests() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('PENDING')
  const [remark, setRemark] = useState({})
  const [processing, setProcessing] = useState({})

  const fetchBookings = async () => {
    try {
      const res = await bookingAPI.getAllAdmin(filter !== 'ALL' ? filter : null)
      setBookings(res.data)
    } catch { toast.error('Failed to load bookings') }
    finally { setLoading(false) }
  }

  useEffect(() => { setLoading(true); fetchBookings() }, [filter])

  const handleApprove = async (id) => {
    setProcessing(p => ({ ...p, [id]: true }))
    try {
      await bookingAPI.approve(id, remark[id])
      toast.success('Booking approved and customer notified!')
      fetchBookings()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to approve')
    } finally { setProcessing(p => ({ ...p, [id]: false })) }
  }

  const handleReject = async (id) => {
    if (!remark[id]) { toast.error('Please provide a reason for rejection'); return }
    setProcessing(p => ({ ...p, [id]: 'reject' }))
    try {
      await bookingAPI.reject(id, remark[id])
      toast.success('Booking rejected')
      fetchBookings()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reject')
    } finally { setProcessing(p => ({ ...p, [id]: false })) }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title">Booking Requests</h1>
        <p className="page-subtitle">Review and manage all customer booking requests</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${filter === s ? 'bg-primary-600 text-white border-primary-500' : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'}`}>
            {s === 'ALL' ? 'All' : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {loading ? <LoadingSpinner /> : bookings.length === 0 ? (
        <div className="text-center py-20">
          <Building2 className="w-14 h-14 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400">No {filter.toLowerCase()} booking requests</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="glass-card-dark border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-all">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Room Info */}
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={b.roomImageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200'} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-white font-semibold">{b.roomTitle}</h3>
                      <span className={`badge-${b.status.toLowerCase()} badge text-xs`}>{b.status}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-2"><MapPin size={11} />{b.roomLocation}</div>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><User size={11} />{b.userName} ({b.userEmail})</span>
                      <span className="flex items-center gap-1"><Calendar size={11} />{b.checkInDate} → {b.checkOutDate}</span>
                      <span className="text-primary-400 font-semibold">₹{Number(b.roomPrice).toLocaleString('en-IN')}/mo</span>
                    </div>
                    {b.adminRemark && (
                      <div className="mt-2 text-xs text-gray-400 bg-white/5 rounded px-2 py-1">
                        Admin note: {b.adminRemark}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {b.status === 'PENDING' && (
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <input
                      className="input-field text-xs py-2"
                      placeholder="Remark (required for reject)"
                      value={remark[b.id] || ''}
                      onChange={e => setRemark(r => ({ ...r, [b.id]: e.target.value }))}
                    />
                    <div className="flex gap-2">
                      <button onClick={() => handleApprove(b.id)} disabled={!!processing[b.id]}
                        className="btn-success flex-1 text-xs py-2 flex items-center justify-center gap-1">
                        <CheckCircle2 size={13} /> {processing[b.id] === true ? '...' : 'Approve'}
                      </button>
                      <button onClick={() => handleReject(b.id)} disabled={!!processing[b.id]}
                        className="btn-danger flex-1 text-xs py-2 flex items-center justify-center gap-1">
                        <XCircle size={13} /> {processing[b.id] === 'reject' ? '...' : 'Reject'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
