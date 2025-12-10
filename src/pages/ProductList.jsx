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

  const handlePaymentConfirm = () => {
    const targets =
      paymentMode === 'cart'
        ? cartItems
        : purchaseItem
          ? [purchaseItem]
          : []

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
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Product catalog</h2>
          <p className="text-sm text-slate-500">See everything available across the network.</p>
        </div>
        {user?.role === 'Admin' && (
          <Link
            to="/products/add"
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700"
          >
            Add new
          </Link>
        )}
      </div>

      {user?.role === 'Customer' && <CartSummary onCheckout={handleCartCheckout} />}

      <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => {
          const actions = []
          const soldOut = product.quantity <= 0

          if (user?.role === 'Admin') {
            actions.push(
              <Link
                key="edit"
                to={`/products/${product.id}/edit`}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Edit
              </Link>
            )
            actions.push(
              <button
                key="delete"
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                Delete
              </button>
            )
          }

          if (user?.role === 'Customer') {
            actions.push(
              <button
                key="cart"
                type="button"
                disabled={soldOut}
                onClick={() => handleAddToCart(product)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  soldOut
                    ? 'cursor-not-allowed border-slate-100 text-slate-400'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Add to cart
              </button>
            )
            actions.push(
              <button
                key="buy"
                type="button"
                disabled={soldOut}
                onClick={() => handleBuyNow(product)}
                className={`rounded-full px-4 py-2 text-xs font-semibold text-white shadow transition ${
                  soldOut
                    ? 'cursor-not-allowed bg-slate-300'
                    : 'bg-brand-600 hover:bg-brand-700'
                }`}
              >
                Buy now
              </button>
            )
          }

          return <ProductCard key={product.id} product={product} actions={actions} />
        })}
      </motion.div>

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
    </section>
  )
}

