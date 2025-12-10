import { createContext, useContext, useMemo, useState } from 'react'

const demoUsers = [
  {
    id: 'u-1',
    name: 'Ava Admin',
    email: 'admin@stockpro.com',
    role: 'Admin',
    password: 'admin123',
  },
  {
    id: 'u-2',
    name: 'Dylan Dealer',
    email: 'dealer@stockpro.com',
    role: 'Dealer',
    password: 'dealer123',
  },
  {
    id: 'u-3',
    name: 'Cara Customer',
    email: 'customer@stockpro.com',
    role: 'Customer',
    password: 'customer123',
  },
]

const AuthContext = createContext()

const newId = () =>
  (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 11))

const USER_KEY = 'stock-app-user'
const USERS_KEY = 'stock-app-users'

const persistUser = (user) => {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(USER_KEY)
  }
}

const loadUser = () => {
  try {
    const stored = localStorage.getItem(USER_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Failed to parse stored user', error)
    return null
  }
}

const loadUsers = () => {
  try {
    const stored = localStorage.getItem(USERS_KEY)
    return stored ? JSON.parse(stored) : demoUsers
  } catch (error) {
    console.error('Failed to parse stored users', error)
    return demoUsers
  }
}

const persistUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => loadUser())
  const [users, setUsers] = useState(() => loadUsers())
  const [loading, setLoading] = useState(false)

  const login = async ({ email, password }, options = {}) => {
    setLoading(true)
    try {
      const found = users.find(
        (demoUser) =>
          demoUser.email.toLowerCase() === email.toLowerCase() && demoUser.password === password
      )

      if (!found) {
        throw new Error('Invalid credentials')
      }

      if (options.role && found.role !== options.role) {
        throw new Error(`This account belongs to the ${found.role} portal`)
      }

      const { password: _ignored, ...safeUser } = found
      const sessionUser = { ...safeUser, token: `demo-${newId()}` }
      persistUser(sessionUser)
      setUser(sessionUser)
      return sessionUser
    } finally {
      setLoading(false)
    }
  }

  const register = async (payload) => {
    setLoading(true)
    try {
      const alreadyExists = users.some(
        (existing) => existing.email.toLowerCase() === payload.email.toLowerCase()
      )
      if (alreadyExists) {
        throw new Error('Email already registered')
      }

      const newUser = {
        id: newId(),
        ...payload,
      }
      const updatedUsers = [newUser, ...users]
      setUsers(updatedUsers)
      persistUsers(updatedUsers)
      return newUser
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    persistUser(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      roles: ['Admin', 'Dealer', 'Customer'],
      login,
      logout,
      register,
    }),
    [user, loading, users]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
