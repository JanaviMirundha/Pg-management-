import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Building2, Menu, X, Bell, User, LogOut, ChevronDown, Home, Info, Phone, Search } from 'lucide-react'

export default function Navbar() {
  const { isAuthenticated, isAdmin, isCustomer, user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setProfileOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-200/95 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-violet rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white hidden sm:block">
              PG <span className="text-primary-400">Management</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" icon={<Home size={16} />}>Home</NavLink>
            <NavLink to="/listings" icon={<Search size={16} />}>Listings</NavLink>
            <NavLink to="/about" icon={<Info size={16} />}>About</NavLink>
            <NavLink to="/contact" icon={<Phone size={16} />}>Contact</NavLink>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {isAuthenticated() ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-3 py-2 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-white hidden sm:block max-w-[100px] truncate">{user?.name}</span>
                  <ChevronDown size={14} className={`text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 glass-card-dark border border-white/10 shadow-2xl overflow-hidden animate-fade-in">
                    <div className="px-4 py-3 border-b border-white/10">
                      <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                      <span className={`text-xs font-medium ${isAdmin() ? 'text-primary-400' : 'text-emerald-400'}`}>
                        {user?.role}
                      </span>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={() => { navigate(isAdmin() ? '/admin/dashboard' : '/customer/dashboard'); setProfileOpen(false) }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"
                      >
                        <User size={14} /> Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/20 text-sm text-red-400 hover:text-red-300 transition-colors"
                      >
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm text-gray-300 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-white/5 animate-fade-in">
            <div className="flex flex-col gap-1">
              <MobileNavLink to="/" onClick={() => setMobileOpen(false)}>Home</MobileNavLink>
              <MobileNavLink to="/listings" onClick={() => setMobileOpen(false)}>Listings</MobileNavLink>
              <MobileNavLink to="/about" onClick={() => setMobileOpen(false)}>About</MobileNavLink>
              <MobileNavLink to="/contact" onClick={() => setMobileOpen(false)}>Contact</MobileNavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function NavLink({ to, children, icon }) {
  return (
    <Link to={to} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all">
      {icon}{children}
    </Link>
  )
}

function MobileNavLink({ to, children, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="text-gray-300 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-lg font-medium text-sm transition-all">
      {children}
    </Link>
  )
}
