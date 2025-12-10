import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import { useState, useEffect } from 'react'

export const Header = ({ setFilteredProducts }) => {
  const { isAuthenticated, user, logout } = useAuth()
  const { count: cartCount } = useCart()

  const [searchQuery, setSearchQuery] = useState("")
  const [products, setProductsState] = useState([])

  const location = useLocation()
  const isHomePage = location.pathname === '/'

  // Load products from localStorage for searching
  useEffect(() => {
    const saved = localStorage.getItem("products")
    if (saved) setProductsState(JSON.parse(saved))
  }, [])

  // Filter logic
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredProducts(products)  // show all if empty
      return
    }

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    setFilteredProducts(filtered)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#131921] text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-brand-600">
            <span className="text-lg font-bold">IS</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Inventory Studio</p>
            <p className="text-xs text-gray-300">Smart Stock</p>
          </div>
        </Link>

        {/* Search Bar */}
        {isHomePage && (
          <div className="flex flex-1 items-center">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-l-md border-0 px-4 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="h-10 rounded-r-md bg-[#febd69] px-4 text-sm font-semibold text-gray-900 hover:bg-[#f3a847]"
            >
              🔍
            </button>
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <div className="hidden text-xs sm:block">
                <p className="text-gray-300">Hello, {user?.name?.split(' ')[0] || 'User'}</p>
                <p className="font-semibold">Account & Lists</p>
              </div>

              <Link to="/products" className="hidden text-xs sm:block">
                <p className="text-gray-300">Returns</p>
                <p className="font-semibold">& Orders</p>
              </Link>

              <Link to="/products" className="flex items-center gap-1 rounded px-2 py-1 hover:border-white">
                <span className="text-xl">🛒</span>
                <span className="hidden font-semibold sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="rounded-full bg-[#febd69] px-1.5 py-0.5 text-xs font-bold text-gray-900">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={logout}
                className="hidden rounded px-2 py-1 text-xs font-semibold hover:border-white sm:block"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/admin" className="hidden text-xs sm:block">
                <p className="text-gray-300">Hello, sign in</p>
                <p className="font-semibold">Account & Lists</p>
              </Link>
              <Link to="/customer" className="flex items-center gap-1 rounded px-2 py-1 hover:border-white">
                <span className="text-xl">🛒</span>
                <span className="hidden font-semibold sm:inline">Cart</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  )
}
