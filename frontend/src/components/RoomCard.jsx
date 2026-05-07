import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Users, IndianRupee, Wifi, Utensils, Dumbbell, Zap, Wind, Star } from 'lucide-react'

const amenityIcons = { WiFi: Wifi, Meals: Utensils, Gym: Dumbbell, AC: Wind, 'Power Backup': Zap }

function AmenityTag({ name }) {
  const Icon = amenityIcons[name]
  return (
    <span className="flex items-center gap-1 text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-lg">
      {Icon && <Icon size={10} />}{name}
    </span>
  )
}

export default function RoomCard({ room }) {
  const genderColors = { MALE: 'text-blue-400 bg-blue-400/10 border-blue-400/20', FEMALE: 'text-pink-400 bg-pink-400/10 border-pink-400/20', UNISEX: 'text-green-400 bg-green-400/10 border-green-400/20' }
  const amenitiesList = room.amenities ? room.amenities.split(',').slice(0, 4) : []

  return (
    <div className="glass-card-dark border border-white/5 hover:border-primary-500/30 transition-all duration-300 overflow-hidden group hover:shadow-glow-lg">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={room.imageUrl || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'}
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-200/80 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`badge border ${genderColors[room.genderType]}`}>{room.genderType}</span>
          <span className="badge bg-primary-500/20 text-primary-300 border border-primary-500/30">{room.roomType}</span>
        </div>
        <div className="absolute bottom-3 right-3 bg-dark-200/90 backdrop-blur-sm rounded-lg px-3 py-1">
          <p className="text-white font-bold text-sm flex items-center gap-1">
            <IndianRupee size={12} />
            {Number(room.pricePerMonth).toLocaleString('en-IN')}
            <span className="text-gray-400 font-normal text-xs">/mo</span>
          </p>
        </div>
        {!room.isAvailable && (
          <div className="absolute inset-0 bg-dark-200/60 flex items-center justify-center">
            <span className="bg-red-500/80 text-white text-sm font-semibold px-3 py-1 rounded-full">Not Available</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-white text-base mb-1 line-clamp-1 group-hover:text-primary-300 transition-colors">{room.title}</h3>
        <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
          <MapPin size={12} />{room.location}
        </div>

        <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
          <Users size={12} />
          <span>{room.availableBeds}/{room.totalBeds} beds available</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {amenitiesList.map(a => <AmenityTag key={a} name={a.trim()} />)}
          {room.amenities && room.amenities.split(',').length > 4 && (
            <span className="text-xs text-gray-500 px-2 py-1">+{room.amenities.split(',').length - 4} more</span>
          )}
        </div>

        <Link
          to={`/rooms/${room.id}`}
          className={`btn-primary w-full justify-center text-sm py-2.5 ${!room.isAvailable ? 'opacity-50 pointer-events-none' : ''}`}
        >
          {room.isAvailable ? 'View Details' : 'Not Available'}
        </Link>
      </div>
    </div>
  )
}
