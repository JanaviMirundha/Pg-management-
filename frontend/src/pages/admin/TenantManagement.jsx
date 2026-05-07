import React, { useEffect, useState } from 'react'
import { adminAPI } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { Users, Mail, Phone, Trash2, Search, User } from 'lucide-react'

export default function TenantManagement() {
  const [tenants, setTenants] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchTenants = () => {
    adminAPI.getTenants()
      .then(res => setTenants(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchTenants() }, [])

  const filtered = tenants.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = async (id) => {
    if (!confirm('Remove this tenant? This action cannot be undone.')) return
    try {
      await adminAPI.deleteTenant(id)
      toast.success('Tenant removed')
      fetchTenants()
    } catch { toast.error('Failed to remove tenant') }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="page-title">Tenant Management</h1>
          <p className="page-subtitle">{tenants.length} registered customers</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input className="input-field pl-10" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Table */}
      <div className="glass-card-dark border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                {['Tenant', 'Email', 'Phone', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400">No tenants found</td></tr>
              ) : (
                filtered.map(tenant => (
                  <tr key={tenant.id} className="table-row">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                          {tenant.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">{tenant.name}</p>
                          <p className="text-gray-500 text-xs">{tenant.address || 'No address'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-gray-300 text-sm"><Mail size={12} />{tenant.email}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-gray-300 text-sm"><Phone size={12} />{tenant.phone || 'N/A'}</span>
                    </td>
                    <td className="px-5 py-4 text-gray-400 text-xs">{tenant.createdAt ? new Date(tenant.createdAt).toLocaleDateString('en-IN') : 'N/A'}</td>
                    <td className="px-5 py-4">
                      <button onClick={() => handleDelete(tenant.id)} className="btn-danger text-xs py-1.5 px-3">
                        <Trash2 size={12} /> Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-white/5 px-5 py-3 text-xs text-gray-500">
          Showing {filtered.length} of {tenants.length} tenants
        </div>
      </div>
    </div>
  )
}
