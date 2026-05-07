import React from 'react'
import { Building2, Shield, Users, Award, Heart, Target } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">About Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We're on a mission to make PG accommodation transparent, affordable, and hassle-free for everyone.
          </p>
        </div>

        {/* Mission */}
        <div className="glass-card-dark border border-primary-500/20 p-10 rounded-3xl mb-12 text-center bg-gradient-to-br from-primary-900/20 to-transparent">
          <Target className="w-12 h-12 text-primary-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
            To provide a seamless digital platform connecting PG owners with residents, ensuring transparency,
            comfort, and trust in every accommodation experience. We believe everyone deserves a safe, 
            comfortable place to call home.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Shield, title: 'Safety First', desc: 'All PGs are verified with CCTV, 24/7 security and emergency protocols in place.' },
            { icon: Heart, title: 'Community Focused', desc: 'We build communities, not just provide accommodation. Join thousands of happy residents.' },
            { icon: Award, title: 'Quality Assured', desc: 'Strict quality checks ensure every PG meets our high standards of comfort and cleanliness.' },
          ].map((v, i) => {
            const Icon = v.icon
            return (
              <div key={i} className="glass-card-dark border border-white/5 p-6 rounded-2xl hover:border-primary-500/30 transition-all">
                <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Team */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">Our Team</h2>
          <p className="text-gray-400">Passionate individuals dedicated to improving your living experience</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: 'Arjun Mehta', role: 'Founder & CEO', emoji: '👨‍💼' },
            { name: 'Priya Sharma', role: 'Head of Operations', emoji: '👩‍💻' },
            { name: 'Rohit Kumar', role: 'Tech Lead', emoji: '🧑‍🔧' },
          ].map((member, i) => (
            <div key={i} className="glass-card-dark border border-white/5 p-6 rounded-2xl text-center hover:border-primary-500/30 transition-all">
              <div className="text-5xl mb-3">{member.emoji}</div>
              <h3 className="text-white font-semibold">{member.name}</h3>
              <p className="text-primary-400 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
