import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts'

const monthlyRevenue = [
  { month: 'Jan', revenue: 45000, bookings: 12 },
  { month: 'Feb', revenue: 52000, bookings: 15 },
  { month: 'Mar', revenue: 61000, bookings: 18 },
  { month: 'Apr', revenue: 58000, bookings: 16 },
  { month: 'May', revenue: 75000, bookings: 22 },
  { month: 'Jun', revenue: 82000, bookings: 25 },
  { month: 'Jul', revenue: 91000, bookings: 28 },
]

const roomTypeData = [
  { name: 'Single', value: 40 },
  { name: 'Double', value: 35 },
  { name: 'Triple', value: 25 },
]

const genderData = [
  { name: 'Male', value: 45 },
  { name: 'Female', value: 30 },
  { name: 'Unisex', value: 25 },
]

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e']
const tooltipStyle = { background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }

export default function Analytics() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="page-subtitle">Visual insights into your PG management performance</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: '₹5,64,000', change: '+18%', color: 'text-emerald-400' },
          { label: 'Bookings', value: '136', change: '+22%', color: 'text-primary-400' },
          { label: 'Avg. Per Month', value: '₹80,571', change: '+12%', color: 'text-amber-400' },
          { label: 'Occupancy Rate', value: '84%', change: '+5%', color: 'text-violet-400' },
        ].map((item, i) => (
          <div key={i} className="glass-card-dark border border-white/5 rounded-2xl p-5">
            <p className="text-gray-400 text-xs mb-1">{item.label}</p>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-emerald-400 text-xs mt-1">{item.change} this quarter</p>
          </div>
        ))}
      </div>

      {/* Revenue Area Chart */}
      <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold mb-1">Revenue & Bookings Trend</h2>
        <p className="text-gray-400 text-xs mb-6">Monthly performance over the past 7 months</p>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={monthlyRevenue}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
            <Tooltip contentStyle={tooltipStyle} formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
            <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#colorRev)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Bookings Bar */}
        <div className="lg:col-span-2 glass-card-dark border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-1">Monthly Bookings</h2>
          <p className="text-gray-400 text-xs mb-6">Number of bookings per month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyRevenue}>
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="bookings" fill="#10b981" radius={[6, 6, 0, 0]} name="Bookings" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Room Type Distribution */}
        <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-1">Room Types</h2>
          <p className="text-gray-400 text-xs mb-4">Distribution by room type</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={roomTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={4} dataKey="value">
                {roomTypeData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend formatter={v => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{v}</span>} />
              <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="glass-card-dark border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold mb-4">Gender Distribution of PGs</h2>
        <div className="flex items-center gap-8">
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" outerRadius={85} dataKey="value">
                {genderData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {genderData.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-gray-300 text-sm">{item.name}</span>
                <span className="text-white font-bold ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
