import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { roomAPI, bookingAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/LoadingSpinner'
import { MapPin, Users, IndianRupee, Wifi, Calendar, ArrowLeft, CheckCircle2, BedDouble } from 'lucide-react'

export default function RoomDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, isCustomer } = useAuth()
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState({ checkInDate: '', checkOutDate: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    roomAPI.getById(id)
      .then(res => setRoom(res.data))
      .catch(() => toast.error('Room not found'))
      .finally(() => setLoading(false))
  }, [id])

  const handleBook = async (e) => {
    e.preventDefault()
    if (!isAuthenticated()) { navigate('/login'); return }
    if (!isCustomer()) { toast.error('Only customers can book rooms'); return }
    if (!booking.checkInDate || !booking.checkOutDate) { toast.error('Please select dates'); return }
    setSubmitting(true)
    try {
      await bookingAPI.create({ roomId: room.id, checkInDate: booking.checkInDate, checkOutDate: booking.checkOutDate })
      toast.success('Booking request sent! Awaiting admin approval.')
      navigate('/customer/bookings')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed')
    } finally { setSubmitting(false) }
  }

  if (loading) return <div className="pt-20"><LoadingSpinner /></div>
  if (!room) return <div className="pt-20 text-center text-gray-400">Room not found</div>

  const amenities = room.amenities ? room.amenities.split(',') : []

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Room Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden">
              <img src={room.imageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'}
                alt={room.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-200/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="badge bg-primary-500/80 text-white">{room.genderType}</span>
                <span className="badge bg-dark-200/80 text-white">{room.roomType}</span>
                {!room.isAvailable && <span className="badge bg-red-500/80 text-white">Full</span>}
              </div>
            </div>

            {/* Room Details */}
            <div className="glass-card-dark border border-white/5 p-6 rounded-2xl">
              <h1 className="text-2xl font-bold text-white mb-2">{room.title}</h1>
              <div className="flex items-center gap-1 text-gray-400 text-sm mb-4"><MapPin size={14} />{room.location}</div>
              <p className="text-gray-300 leading-relaxed mb-6">{room.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Room Type', value: room.roomType },
                  { label: 'Gender', value: room.genderType },
                  { label: 'Total Beds', value: room.totalBeds },
                  { label: 'Available', value: `${room.availableBeds} beds` },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="text-white font-semibold text-sm">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-white font-semibold mb-3">Amenities Included</h3>
                <div className="flex flex-wrap gap-2">
                  {amenities.map((a, i) => (
                    <span key={i} className="flex items-center gap-1.5 bg-primary-500/10 border border-primary-500/20 text-primary-300 px-3 py-1.5 rounded-lg text-sm">
                      <CheckCircle2 size={12} /> {a.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-1">
            <div className="glass-card-dark border border-primary-500/20 p-6 rounded-2xl sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-400 text-sm">Monthly Rent</p>
                  <p className="text-3xl font-bold text-white flex items-center gap-1">
                    <span className="text-xl text-gray-400">₹</span>
                    {Number(room.pricePerMonth).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className={`badge ${room.isAvailable ? 'badge-approved' : 'badge-rejected'} text-sm px-3 py-1.5`}>
                  {room.isAvailable ? 'Available' : 'Full'}
                </div>
              </div>

              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Check-in Date</label>
                  <input type="date" required min={new Date().toISOString().split('T')[0]}
                    className="input-field text-sm" value={booking.checkInDate}
                    onChange={e => setBooking(b => ({ ...b, checkInDate: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Check-out Date</label>
                  <input type="date" required min={booking.checkInDate || new Date().toISOString().split('T')[0]}
                    className="input-field text-sm" value={booking.checkOutDate}
                    onChange={e => setBooking(b => ({ ...b, checkOutDate: e.target.value }))} />
                </div>

                <button type="submit" disabled={submitting || !room.isAvailable}
                  className="btn-primary w-full justify-center py-3">
                  {submitting ? 'Sending...' : isAuthenticated() ? 'Send Booking Request' : 'Login to Book'}
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-3">
                Your request will be sent for admin approval
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
