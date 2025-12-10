import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'

const roleDescriptions = {
  Admin: 'Manage catalogs, pricing, inventory limits, and smart alerts.',
  Dealer: 'Balance incoming shipments, update counts, and watch low-stock flashes.',
  Customer: 'Browse live product cards and place reliable fulfillment requests.',
}

const roleRedirect = {
  Admin: '/products',
  Dealer: '/stock',
  Customer: '/products',
}

const fieldClass =
  'w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100'

export const RolePortal = ({ role }) => {
  const navigate = useNavigate()
  const { login, register, loading } = useAuth()
  const notify = useNotifications()

  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' })

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await login(loginForm, { role })
      notify.success(`Welcome back ${user.name}`)
      navigate(roleRedirect[role] ?? '/dashboard', { replace: true })
    } catch (error) {
      notify.error(error.message ?? 'Unable to login right now')
    }
  }

  const handleRegister = async (event) => {
    event.preventDefault()
    try {
      await register({ ...registerForm, role })
      notify.success('Account ready! Login with your credentials.')
      setRegisterForm({ name: '', email: '', password: '' })
      setLoginForm((prev) => ({ ...prev, email: registerForm.email }))
    } catch (error) {
      notify.error(error.message ?? 'Unable to register right now')
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          {role} portal
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Secure login & registration for {role.toLowerCase()}s
        </h1>
        <p className="text-sm text-slate-500">{roleDescriptions[role]}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6 shadow-card"
          onSubmit={handleLogin}
        >
          <h2 className="text-lg font-semibold text-slate-900">Login</h2>
          <p className="text-sm text-slate-500">
            Already invited? Sign in with your registered email.
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-600">Email</label>
              <input
                type="email"
                className={fieldClass}
                value={loginForm.email}
                onChange={(event) =>
                  setLoginForm((prev) => ({ ...prev, email: event.target.value }))
                }
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-600">Password</label>
              <input
                type="password"
                className={fieldClass}
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm((prev) => ({ ...prev, password: event.target.value }))
                }
                required
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-700 disabled:opacity-75"
            >
              {loading ? 'Checking credentials…' : `${role} login`}
            </motion.button>
          </div>
        </motion.form>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-3xl p-6 shadow-card"
          onSubmit={handleRegister}
        >
          <h2 className="text-lg font-semibold text-slate-900">Register</h2>
          <p className="text-sm text-slate-500">Need access? Request it with a few details.</p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-600">Full name</label>
              <input
                className={fieldClass}
                value={registerForm.name}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, name: event.target.value }))
                }
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-600">Email</label>
              <input
                type="email"
                className={fieldClass}
                value={registerForm.email}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, email: event.target.value }))
                }
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-600">Password</label>
              <input
                type="password"
                className={fieldClass}
                value={registerForm.password}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, password: event.target.value }))
                }
                required
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow hover:bg-slate-50 disabled:opacity-75"
            >
              {loading ? 'Submitting…' : `Request ${role} access`}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </div>
  )
}

export const AdminPortal = () => <RolePortal role="Admin" />
export const DealerPortal = () => <RolePortal role="Dealer" />
export const CustomerPortal = () => <RolePortal role="Customer" />

