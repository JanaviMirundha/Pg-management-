import React, { useEffect, useState } from 'react'
import { paymentAPI } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import StatCard from '../../components/StatCard'
import { IndianRupee, CheckCircle2, CreditCard, TrendingUp } from 'lucide-react'

export default function PaymentsDashboard() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    paymentAPI.getAllAdmin()
      .then(res => setPayments(res.data))
      .finally(() => setLoading(false))
  }, [])

  const totalRevenue = payments.filter(p => p.status === 'SUCCESS').reduce((sum, p) => sum + Number(p.amount), 0)

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title">Payments Dashboard</h1>
        <p className="page-subtitle">Track all payment transactions</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} color="green" />
        <StatCard icon={CheckCircle2} label="Successful" value={payments.filter(p => p.status === 'SUCCESS').length} color="primary" />
        <StatCard icon={CreditCard} label="Total Transactions" value={payments.length} color="violet" />
      </div>

      {/* Table */}
      <div className="glass-card-dark border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                {['TXN ID', 'Tenant', 'Room', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400">No payments yet</td></tr>
              ) : (
                payments.map(p => (
                  <tr key={p.id} className="table-row">
                    <td className="px-5 py-4 text-primary-400 text-xs font-mono">{p.transactionId}</td>
                    <td className="px-5 py-4 text-white text-sm font-medium">{p.userName}</td>
                    <td className="px-5 py-4 text-gray-300 text-sm">{p.roomTitle}</td>
                    <td className="px-5 py-4 text-emerald-400 font-semibold text-sm">₹{Number(p.amount).toLocaleString('en-IN')}</td>
                    <td className="px-5 py-4">
                      <span className={`badge-${p.status.toLowerCase()} badge`}>{p.status}</span>
                    </td>
                    <td className="px-5 py-4 text-gray-400 text-xs">
                      {p.paymentDate ? new Date(p.paymentDate).toLocaleDateString('en-IN') : 'N/A'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
