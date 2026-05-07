import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { roomAPI } from '../../services/api'
import RoomCard from '../../components/RoomCard'
import LoadingSpinner from '../../components/LoadingSpinner'
import { ArrowRight, Building2, Shield, Star, Users, MapPin, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react'

const stats = [
  { label: 'Verified PGs', value: '200+', icon: Building2 },
  { label: 'Happy Residents', value: '1500+', icon: Users },
  { label: 'Cities', value: '10+', icon: MapPin },
  { label: 'Satisfied Clients', value: '98%', icon: Star },
]

const features = [
  { icon: Shield, title: 'Safe & Secure', desc: 'CCTV surveillance and 24/7 security in all registered PGs.' },
  { icon: CheckCircle2, title: 'Verified Listings', desc: 'Every PG is personally verified by our team for quality standards.' },
  { icon: TrendingUp, title: 'Instant Booking', desc: 'Book your room instantly with our streamlined approval system.' },
  { icon: Sparkles, title: 'Premium Amenities', desc: 'Wi-Fi, meals, AC, gym and more at affordable prices.' },
]

export default function Home() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    roomAPI.getAll()
      .then(res => setRooms(res.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-hero-gradient overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 w-fit px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Sparkles size={14} className="text-primary-400" />
              <span className="text-primary-300 text-sm font-medium">India's #1 PG Management Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-slide-up">
              Find Your Perfect
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
                PG Accommodation
              </span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed animate-slide-up max-w-xl">
              Discover verified, affordable, and comfortable PG rooms across Bangalore.
              Safe, transparent, and hassle-free booking with real-time approval tracking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
              <Link to="/listings" className="btn-primary text-lg py-4 px-8">
                Explore Rooms <ArrowRight size={20} />
              </Link>
              <Link to="/register" className="btn-secondary text-lg py-4 px-8">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-4">
          {[
            { label: 'Available Rooms', value: '50+', color: 'from-primary-500/20 to-primary-700/20' },
            { label: 'Avg. Rating', value: '4.8 ★', color: 'from-amber-500/20 to-amber-700/20' },
            { label: 'Starting from', value: '₹4,500/mo', color: 'from-emerald-500/20 to-emerald-700/20' },
          ].map((item, i) => (
            <div key={i} className={`glass-card bg-gradient-to-br ${item.color} p-4 rounded-2xl min-w-[180px] animate-slide-up`} style={{ animationDelay: `${i * 0.1}s` }}>
              <p className="text-gray-300 text-xs">{item.label}</p>
              <p className="text-white font-bold text-xl">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-dark-100 border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 mx-auto bg-primary-500/10 rounded-xl flex items-center justify-center mb-3">
                    <Icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Choose Us?</h2>
            <p className="text-gray-400 max-w-xl mx-auto">We provide a seamless PG booking experience with verified listings and transparent pricing.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="glass-card-dark p-6 border border-white/5 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-dark-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Featured Rooms</h2>
              <p className="text-gray-400">Handpicked, verified PG rooms just for you</p>
            </div>
            <Link to="/listings" className="btn-secondary hidden sm:flex">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? <LoadingSpinner /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map(room => <RoomCard key={room.id} room={room} />)}
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link to="/listings" className="btn-primary inline-flex">View All Rooms <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card bg-gradient-to-br from-primary-900/50 to-purple-900/30 border border-primary-500/20 p-12 rounded-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to find your new home?</h2>
            <p className="text-gray-300 mb-8 text-lg">Join thousands of satisfied residents who found their perfect PG with us.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-lg py-4 px-10">
                Register Now <ArrowRight size={20} />
              </Link>
              <Link to="/listings" className="btn-secondary text-lg py-4 px-10">Browse Rooms</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
