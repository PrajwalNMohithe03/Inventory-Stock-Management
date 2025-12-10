import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useProducts } from '../contexts/ProductContext'
import { useAuth } from '../contexts/AuthContext'
import { ProductCard } from '../components/products/ProductCard'
import { ConfirmModal } from '../components/common/ConfirmModal'
import { useCart } from '../contexts/CartContext'
import { CartSummary } from '../components/cart/CartSummary'
import { PaymentModal } from '../components/cart/PaymentModal'
import { useNotifications } from '../contexts/NotificationContext'

export const ProductList = () => {
  const { products, deleteProduct, adjustStock, getProduct } = useProducts()
  const { user } = useAuth()
  const { addItem, items: cartItems, clearCart } = useCart()
  const notify = useNotifications()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paymentMode, setPaymentMode] = useState('single')
  const [purchaseItem, setPurchaseItem] = useState(null)
  const [sortBy, setSortBy] = useState('featured')
  const [filterCategory, setFilterCategory] = useState('all')

  const categories = ['all', ...new Set(products.map((p) => p.category))]

  const filteredProducts = products.filter(
    (p) => filterCategory === 'all' || p.category === filterCategory
  )
  

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return (b.rating || 0) - (a.rating || 0)
      default:
        return 0
    }
  })

  const handleDelete = () => {
    if (selectedProduct) {
      deleteProduct(selectedProduct.id)
      setSelectedProduct(null)
    }
  }

  const handleAddToCart = (product) => {
    if (!product || product.quantity <= 0) {
      notify.warning('This product is out of stock')
      return
    }

    const existing = cartItems.find((item) => item.id === product.id)
    const desiredQuantity = (existing?.quantity ?? 0) + 1
    if (desiredQuantity > product.quantity) {
      notify.error(`Only ${product.quantity} units available`)
      return
    }

    addItem(product, 1)
  }

  const handleBuyNow = (product) => {
    if (!product || product.quantity <= 0) {
      notify.warning('This product is out of stock')
      return
    }
    setPurchaseItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    })
    setPaymentMode('single')
    setPaymentOpen(true)
  }

  const handleCartCheckout = () => {
    if (!cartItems.length) {
      notify.info('Add some products to cart first')
      return
    }
    setPaymentMode('cart')
    setPaymentOpen(true)
  }

  const handleQuantityChange = (quantity) => {
    if (!purchaseItem) return
    const product = getProduct(purchaseItem.id)
    if (!product) return
    const safeQuantity = Math.max(1, Math.min(quantity, product.quantity))
    setPurchaseItem((prev) => (prev ? { ...prev, quantity: safeQuantity } : prev))
  }

  const handlePaymentConfirm = (data) => {
    const targets = data?.items || (paymentMode === 'cart'
      ? cartItems
      : purchaseItem
        ? [purchaseItem]
        : [])

    if (!targets.length) return

    for (const item of targets) {
      const product = getProduct(item.id)
      if (!product) {
        notify.error('Product unavailable')
        return
      }
      if (product.quantity < item.quantity) {
        notify.error(`Only ${product.quantity} left for ${product.name}`)
        return
      }
    }

    targets.forEach((item) => {
      adjustStock(item.id, -item.quantity)
    })

    if (paymentMode === 'cart') {
      clearCart()
    } else {
      setPurchaseItem(null)
    }

    setPaymentOpen(false)
    notify.success('Payment confirmed')
  }

  const modalItems =
    paymentMode === 'cart'
      ? cartItems
      : purchaseItem
        ? [purchaseItem]
        : []

  return (
    <div className="bg-gray-100 py-4">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
            <p className="text-sm text-gray-600">
              {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'} found
            </p>
          </div>
          {user?.role === 'Admin' && (
            <Link
              to="/products/add"
              className="rounded-md bg-[#FFD814] px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-[#F7CA00]"
            >
              Add Product
            </Link>
          )}
        </div>

        {/* Filters and Sort */}
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-lg bg-white p-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#FFD814] focus:outline-none focus:ring-1 focus:ring-[#FFD814]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#FFD814] focus:outline-none focus:ring-1 focus:ring-[#FFD814]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Cart Summary for Customers */}
        {user?.role === 'Customer' && <CartSummary onCheckout={handleCartCheckout} />}

        {/* Product Grid */}
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {sortedProducts.map((product) => {
            const actions = []
            const soldOut = product.quantity <= 0

            if (user?.role === 'Admin') {
              actions.push(
                <Link
                  key="edit"
                  to={`/products/${product.id}/edit`}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-center text-xs font-medium text-gray-700 hover:bg-gray-50"
                >
                  Edit
                </Link>
              )
              actions.push(
                <button
                  key="delete"
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full rounded-md border border-red-300 bg-white px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              )
            }

            if (user?.role === 'Customer' || !user) {
              actions.push(
                <button
                  key="cart"
                  type="button"
                  disabled={soldOut}
                  onClick={() => handleAddToCart(product)}
                  className="w-full rounded-md border border-[#D5D9D9] bg-[#FFD814] px-3 py-2 text-xs font-medium text-gray-900 shadow-sm hover:bg-[#F7CA00] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Add to Cart
                </button>
              )
              actions.push(
                <button
                  key="buy"
                  type="button"
                  disabled={soldOut}
                  onClick={() => handleBuyNow(product)}
                  className="w-full rounded-md bg-[#FFA41C] px-3 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#FA8900] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Buy Now
                </button>
              )
            }

            return <ProductCard key={product.id} product={product} actions={actions} />
          })}
        </motion.div>

        {sortedProducts.length === 0 && (
          <div className="rounded-lg bg-white p-12 text-center">
            <p className="text-lg text-gray-600">No products found</p>
          </div>
        )}

        <ConfirmModal
          open={Boolean(selectedProduct)}
          title="Delete product?"
          message={`Are you sure you want to delete ${selectedProduct?.name}? This cannot be undone.`}
          confirmLabel="Yes, delete"
          onConfirm={handleDelete}
          onClose={() => setSelectedProduct(null)}
        />

        <PaymentModal
          open={paymentOpen}
          items={modalItems}
          mode={paymentMode}
          editableQuantity={paymentMode === 'single'}
          onChangeQuantity={handleQuantityChange}
          onClose={() => {
            setPaymentOpen(false)
            setPurchaseItem(null)
          }}
          onConfirm={handlePaymentConfirm}
        />
      </div>
    </div>
  )
}
