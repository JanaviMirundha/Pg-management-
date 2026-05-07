import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('pg_token')
    const storedUser = localStorage.getItem('pg_user')
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (authData) => {
    setToken(authData.token)
    const userData = {
      id: authData.userId,
      name: authData.name,
      email: authData.email,
      role: authData.role,
    }
    setUser(userData)
    localStorage.setItem('pg_token', authData.token)
    localStorage.setItem('pg_user', JSON.stringify(userData))
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('pg_token')
    localStorage.removeItem('pg_user')
  }

  const isAdmin = () => user?.role === 'ADMIN'
  const isCustomer = () => user?.role === 'CUSTOMER'
  const isAuthenticated = () => !!token

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAdmin, isCustomer, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export default AuthContext
