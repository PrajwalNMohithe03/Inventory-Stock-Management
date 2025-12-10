import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { motion } from 'framer-motion'

const linkBase =
  'rounded-lg px-4 py-2 text-sm font-medium transition hover:bg-white/80 hover:text-brand-700'

const roleSpecificLinks = {
  Admin: [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
    { to: '/products/add', label: 'Add Product' },
    { to: '/alerts', label: 'Alerts' },
  ],
  Dealer: [     
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
    { to: '/stock', label: 'Stock Update' },
  ],
  Customer: [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
  ],
}

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/admin', label: 'Admin Page' },
  { to: '/dealer', label: 'Dealer Page' },
  { to: '/customer', label: 'User Page' },
]

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()

  // Determine which links to show
  let linksToShow = publicLinks

  if (isAuthenticated && user) {
    // Show role-specific links when authenticated
    linksToShow = roleSpecificLinks[user.role] || publicLinks
  } else {
    // Show role-specific links based on current portal page
    if (location.pathname === '/admin') {
      linksToShow = roleSpecificLinks.Admin || publicLinks
    } else if (location.pathname === '/dealer') {
      linksToShow = roleSpecificLinks.Dealer || publicLinks
    } else if (location.pathname === '/customer') {
      linksToShow = roleSpecificLinks.Customer || publicLinks
    }
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        {linksToShow.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-600 text-white' : 'text-slate-600'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <>
            <div className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {user.role}
            </div>
            <p className="hidden text-sm text-slate-500 sm:inline">{user.name}</p>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/admin"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
          >
            Access Portals
          </NavLink>
        )}
      </div>
    </motion.nav>
  )
}

