import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { Building2, Github, Twitter, Mail } from 'lucide-react'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-dark-200 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <footer className="bg-dark-100 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white text-lg">PG Management System</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Your trusted platform for finding and managing PG accommodations with transparency, comfort, and modern amenities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/listings" className="hover:text-white transition-colors">Listings</a></li>
                <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><Mail size={14} /> admin@pg.com</li>
                <li>📞 +91 98765 43210</li>
                <li>📍 Bangalore, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 mt-8 pt-8 text-center text-gray-500 text-xs">
            © 2024 PG Management System. Built with ❤️ for comfort living.
          </div>
        </div>
      </footer>
    </div>
  )
}
