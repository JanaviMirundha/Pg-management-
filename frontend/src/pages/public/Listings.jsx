import React, { useState, useEffect } from 'react'
import { roomAPI } from '../../services/api'
import RoomCard from '../../components/RoomCard'
import LoadingSpinner from '../../components/LoadingSpinner'
import { Search, Filter, X } from 'lucide-react'

const genderTypes = ['', 'MALE', 'FEMALE', 'UNISEX']
const roomTypes = ['', 'SINGLE', 'DOUBLE', 'TRIPLE']

export default function Listings() {
  const [rooms, setRooms] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState({ location: '', minPrice: '', maxPrice: '', genderType: '', roomType: '' })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => { fetchRooms() }, [])

  const fetchRooms = async () => {
    try {
      const res = await roomAPI.getAll()
      setRooms(res.data)
      setFiltered(res.data)
    } catch (e) {}
    finally { setLoading(false) }
  }

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = {}
      if (search.location) params.location = search.location
      if (search.minPrice) params.minPrice = search.minPrice
      if (search.maxPrice) params.maxPrice = search.maxPrice
      if (search.genderType) params.genderType = search.genderType
      if (search.roomType) params.roomType = search.roomType
      const res = await roomAPI.search(params)
      setFiltered(res.data)
    } catch (e) { setFiltered(rooms) }
    finally { setLoading(false) }
  }

  const handleReset = () => {
    setSearch({ location: '', minPrice: '', maxPrice: '', genderType: '', roomType: '' })
    setFiltered(rooms)
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Available PG Rooms</h1>
          <p className="text-gray-400">Find the perfect accommodation that suits your needs</p>
        </div>

        {/* Search Bar */}
        <div className="glass-card-dark border border-white/10 p-6 rounded-2xl mb-8">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                className="input-field pl-10"
                placeholder="Search by location (e.g. Koramangala, Indiranagar...)"
                value={search.location}
                onChange={e => setSearch(s => ({ ...s, location: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary gap-2">
              <Filter size={16} /> Filters
            </button>
            <button onClick={handleSearch} className="btn-primary">Search</button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 animate-fade-in">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Min Price (₹)</label>
                <input className="input-field text-sm" type="number" placeholder="Min" value={search.minPrice} onChange={e => setSearch(s => ({ ...s, minPrice: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Max Price (₹)</label>
                <input className="input-field text-sm" type="number" placeholder="Max" value={search.maxPrice} onChange={e => setSearch(s => ({ ...s, maxPrice: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Gender Type</label>
                <select className="input-field text-sm" value={search.genderType} onChange={e => setSearch(s => ({ ...s, genderType: e.target.value }))}>
                  {genderTypes.map(g => <option key={g} value={g} className="bg-dark-100">{g || 'All'}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Room Type</label>
                <select className="input-field text-sm" value={search.roomType} onChange={e => setSearch(s => ({ ...s, roomType: e.target.value }))}>
                  {roomTypes.map(r => <option key={r} value={r} className="bg-dark-100">{r || 'All'}</option>)}
                </select>
              </div>
            </div>
          )}
          {(search.location || search.genderType || search.roomType || search.minPrice || search.maxPrice) && (
            <button onClick={handleReset} className="mt-3 flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
              <X size={14} /> Reset filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-400 text-sm">{filtered.length} rooms found</p>
        </div>

        {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-2">No rooms found</p>
            <p className="text-gray-500 text-sm">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(room => <RoomCard key={room.id} room={room} />)}
          </div>
        )}
      </div>
    </div>
  )
}
