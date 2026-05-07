import React, { useEffect, useState } from 'react'
import { roomAPI } from '../../services/api'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/LoadingSpinner'
import { Plus, Edit2, Trash2, X, Save, BedDouble, MapPin, IndianRupee } from 'lucide-react'

const emptyForm = { title: '', description: '', location: '', pricePerMonth: '', genderType: 'MALE', roomType: 'SINGLE', totalBeds: 1, availableBeds: 1, amenities: '', imageUrl: '', isAvailable: true }

export default function ManageRooms() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchRooms = () => {
    roomAPI.getAllAdmin()
      .then(res => setRooms(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchRooms() }, [])

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true) }
  const openEdit = (room) => {
    setForm({ ...room, pricePerMonth: String(room.pricePerMonth), isAvailable: room.isAvailable })
    setEditId(room.id)
    setShowModal(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const data = { ...form, pricePerMonth: parseFloat(form.pricePerMonth), totalBeds: parseInt(form.totalBeds), availableBeds: parseInt(form.availableBeds) }
      if (editId) { await roomAPI.update(editId, data); toast.success('Room updated!') }
      else { await roomAPI.create(data); toast.success('Room added!') }
      setShowModal(false)
      fetchRooms()
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save room') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this room?')) return
    try { await roomAPI.delete(id); toast.success('Room deleted'); fetchRooms() }
    catch { toast.error('Failed to delete') }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="page-title">Manage Rooms</h1>
          <p className="page-subtitle">{rooms.length} rooms total</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><Plus size={18} /> Add Room</button>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {rooms.map(room => (
          <div key={room.id} className="glass-card-dark border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all group">
            <div className="relative h-40 overflow-hidden">
              <img src={room.imageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'} alt={room.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-200/70 to-transparent" />
              <div className="absolute top-2 left-2 flex gap-1">
                <span className="badge bg-primary-500/80 text-white text-xs">{room.genderType}</span>
                <span className="badge bg-dark-100/80 text-white text-xs">{room.roomType}</span>
              </div>
              <div className="absolute top-2 right-2">
                <span className={`badge ${room.isAvailable ? 'badge-approved' : 'badge-rejected'}`}>
                  {room.isAvailable ? 'Available' : 'Full'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-white font-semibold mb-1 line-clamp-1">{room.title}</h3>
              <div className="flex items-center gap-1 text-gray-400 text-xs mb-2"><MapPin size={11} />{room.location}</div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-primary-400 font-bold text-sm">₹{Number(room.pricePerMonth).toLocaleString('en-IN')}/mo</span>
                <span className="text-gray-400 text-xs">{room.availableBeds}/{room.totalBeds} beds</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(room)} className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-primary-500/10 hover:bg-primary-500/20 border border-primary-500/20 text-primary-300 rounded-xl py-2 transition-all">
                  <Edit2 size={12} /> Edit
                </button>
                <button onClick={() => handleDelete(room.id)} className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl py-2 transition-all">
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="glass-card-dark border border-white/10 rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">{editId ? 'Edit Room' : 'Add New Room'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs text-gray-400 mb-1 block">Room Title *</label>
                  <input required className="input-field" placeholder="e.g. Premium Single Room - HSR Layout" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-gray-400 mb-1 block">Description</label>
                  <textarea className="input-field resize-none" rows={3} placeholder="Room description..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Location *</label>
                  <input required className="input-field" placeholder="e.g. Koramangala, Bangalore" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Price/Month (₹) *</label>
                  <input required type="number" className="input-field" placeholder="8500" value={form.pricePerMonth} onChange={e => setForm(f => ({ ...f, pricePerMonth: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Gender Type</label>
                  <select className="input-field" value={form.genderType} onChange={e => setForm(f => ({ ...f, genderType: e.target.value }))}>
                    {['MALE', 'FEMALE', 'UNISEX'].map(g => <option key={g} value={g} className="bg-dark-100">{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Room Type</label>
                  <select className="input-field" value={form.roomType} onChange={e => setForm(f => ({ ...f, roomType: e.target.value }))}>
                    {['SINGLE', 'DOUBLE', 'TRIPLE'].map(r => <option key={r} value={r} className="bg-dark-100">{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Total Beds</label>
                  <input type="number" min={1} className="input-field" value={form.totalBeds} onChange={e => setForm(f => ({ ...f, totalBeds: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Available Beds</label>
                  <input type="number" min={0} className="input-field" value={form.availableBeds} onChange={e => setForm(f => ({ ...f, availableBeds: e.target.value }))} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-gray-400 mb-1 block">Amenities (comma-separated)</label>
                  <input className="input-field" placeholder="WiFi,AC,Meals,Gym,Power Backup" value={form.amenities} onChange={e => setForm(f => ({ ...f, amenities: e.target.value }))} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-gray-400 mb-1 block">Image URL</label>
                  <input type="url" className="input-field" placeholder="https://..." value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="available" className="w-4 h-4 accent-primary-500" checked={form.isAvailable} onChange={e => setForm(f => ({ ...f, isAvailable: e.target.checked }))} />
                  <label htmlFor="available" className="text-sm text-gray-300">Room is Available</label>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center py-3">
                  <Save size={16} /> {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Room'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary px-4">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
