import React from 'react'

export default function StatCard({ icon: Icon, label, value, color = 'primary', trend }) {
  const colorMap = {
    primary: {
      bg: 'bg-primary-500/10',
      border: 'border-primary-500/20',
      iconBg: 'bg-primary-500/20',
      iconColor: 'text-primary-400',
      text: 'text-primary-400',
    },
    green: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      iconBg: 'bg-emerald-500/20',
      iconColor: 'text-emerald-400',
      text: 'text-emerald-400',
    },
    amber: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      iconBg: 'bg-amber-500/20',
      iconColor: 'text-amber-400',
      text: 'text-amber-400',
    },
    rose: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      iconBg: 'bg-rose-500/20',
      iconColor: 'text-rose-400',
      text: 'text-rose-400',
    },
    violet: {
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20',
      iconBg: 'bg-violet-500/20',
      iconColor: 'text-violet-400',
      text: 'text-violet-400',
    },
  }

  const c = colorMap[color] || colorMap.primary

  return (
    <div className={`glass-card-dark border ${c.border} p-6 hover:scale-[1.02] transition-all duration-300 animate-slide-up`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend && (
            <p className={`text-xs mt-1 ${c.text}`}>{trend}</p>
          )}
        </div>
        <div className={`w-12 h-12 ${c.iconBg} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${c.iconColor}`} />
        </div>
      </div>
    </div>
  )
}
