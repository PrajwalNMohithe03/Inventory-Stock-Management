import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { motion } from 'framer-motion'

const roleSpecificLinks = {
  Admin: [
    { to: '/', label: 'All' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
    { to: '/products/add', label: 'Add Product' },
    { to: '/alerts', label: 'Alerts' },
  ],
  Dealer: [
    { to: '/', label: 'All' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
    { to: '/stock', label: 'Stock Update' },
  ],
  Customer: [
    { to: '/', label: 'All' },
    { to: '/products', label: 'Products' },
    { to: '/dashboard', label: 'My Account' },
  ],
}

const publicLinks = [
  { to: '/', label: 'All' },
  { to: '/products', label: 'Products' },
  { to: '/admin', label: 'Admin' },
  { to: '/dealer', label: 'Dealer' },
  { to: '/customer', label: 'Customer' },
]

export const Navbar = () => {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  let linksToShow = publicLinks

  if (isAuthenticated && user) {
    linksToShow = roleSpecificLinks[user.role] || publicLinks
  } else {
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-[#232f3e] text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-2">
        <button
          type="button"
          className="flex items-center gap-1 rounded border border-transparent px-2 py-1 text-sm font-semibold hover:border-white"
        >
          <span className="text-lg">☰</span>
          <span className="hidden sm:inline">All</span>
        </button>
        {linksToShow.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded border border-transparent px-2 py-1 text-sm font-medium transition hover:border-white ${
                isActive ? 'border-white bg-[#37475a]' : ''
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </motion.nav>
  )
}

