import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { paymentAPI, bookingAPI } from '../../services/api'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/LoadingSpinner'
import { CreditCard, Shield, CheckCircle2, Building2, Calendar, IndianRupee, Lock } from 'lucide-react'

export default function PaymentPage() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [paid, setPaid] = useState(false)
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })

  useEffect(() => {
    bookingAPI.getMyBookings()
      .then(res => {
        const b = res.data.find(b => b.id === parseInt(bookingId))
        if (!b) { toast.error('Booking not found'); navigate('/customer/bookings'); return }
        if (b.status !== 'APPROVED') { toast.error('Booking must be approved for payment'); navigate('/customer/bookings'); return }
        setBooking(b)
      })
      .finally(() => setLoading(false))
  }, [bookingId])

  const handlePayment = async (e) => {
    e.preventDefault()
    if (!card.number || !card.name || !card.expiry || !card.cvv) { toast.error('Please fill all card details'); return }
    setProcessing(true)
    try {
      await new Promise(r => setTimeout(r, 2000)) // Simulate processing
      await paymentAPI.processPayment(bookingId)
      setPaid(true)
      toast.success('Payment successful! 🎉')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed. Please try again.')
    } finally { setProcessing(false) }
  }

  if (loading) return <LoadingSpinner />
  if (!booking) return null

  if (paid) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center glass-card-dark border border-emerald-500/20 p-10 rounded-3xl max-w-md w-full animate-slide-up">
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
        <p className="text-gray-400 mb-2">Room: {booking.roomTitle}</p>
        <p className="text-emerald-400 font-bold text-xl mb-6">₹{Number(booking.roomPrice).toLocaleString('en-IN')} Paid</p>
        <button onClick={() => navigate('/customer/bookings')} className="btn-primary w-full justify-center py-3">
          View My Bookings
        </button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-fade-in">
      <div>
        <h1 className="page-title">Payment</h1>
        <p className="page-subtitle">Complete your payment for the approved room</p>
      </div>

      {/* Booking Summary */}
      <div className="glass-card-dark border border-primary-500/20 rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4">Booking Summary</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
            <img src={booking.roomImageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200'} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white font-semibold">{booking.roomTitle}</p>
            <p className="text-gray-400 text-sm">{booking.roomLocation}</p>
          </div>
        </div>
        <div className="space-y-2 border-t border-white/10 pt-4">
          {[
            { label: 'Check-in', value: booking.checkInDate },
            { label: 'Check-out', value: booking.checkOutDate },
            { label: 'Monthly Rent', value: `₹${Number(booking.roomPrice).toLocaleString('en-IN')}` },
          ].map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-gray-400">{item.label}</span>
              <span className="text-white font-medium">{item.value}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold border-t border-white/10 pt-2 mt-2">
            <span className="text-gray-300">Total Amount</span>
            <span className="text-primary-400 text-lg">₹{Number(booking.roomPrice).toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Lock size={16} className="text-emerald-400" />
          <h2 className="text-white font-semibold">Secure Payment</h2>
          <Shield size={14} className="text-emerald-400 ml-auto" />
          <span className="text-emerald-400 text-xs">SSL Encrypted</span>
        </div>
        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">Card Number</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input className="input-field pl-10" placeholder="1234 5678 9012 3456" maxLength={19}
                value={card.number} onChange={e => setCard(c => ({ ...c, number: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim() }))} />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">Cardholder Name</label>
            <input className="input-field" placeholder="Name on card" value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Expiry Date</label>
              <input className="input-field" placeholder="MM/YY" maxLength={5}
                value={card.expiry} onChange={e => setCard(c => ({ ...c, expiry: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">CVV</label>
              <input className="input-field" placeholder="123" maxLength={3} type="password"
                value={card.cvv} onChange={e => setCard(c => ({ ...c, cvv: e.target.value }))} />
            </div>
          </div>
          <button type="submit" disabled={processing} className="btn-primary w-full justify-center py-4 text-lg mt-2">
            {processing ? (
              <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Processing...</>
            ) : (
              <><CreditCard size={20} /> Pay ₹{Number(booking.roomPrice).toLocaleString('en-IN')}</>
            )}
          </button>
        </form>
        <p className="text-center text-xs text-gray-500 mt-4">Demo only — no real payments are processed</p>
      </div>
    </div>
  )
}
