import { motion } from 'framer-motion'
import { useCart } from '../../contexts/CartContext'

export const CartSummary = ({ onCheckout }) => {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart()

  if (!items.length) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900">Your cart</p>
          <p className="text-sm text-slate-500">{items.length} product(s)</p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-semibold text-rose-600 hover:text-rose-700"
        >
          Clear
        </button>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/80 p-3"
          >
            <img src={item.image} alt={item.name} className="h-12 w-12 rounded-2xl object-cover" />
            <div className="flex-1">
              <p className="font-semibold text-slate-900">{item.name}</p>
              <p className="text-xs text-slate-500">${item.price.toFixed(2)}</p>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(event) => {
                const next = Number(event.target.value)
                updateQuantity(item.id, Number.isNaN(next) ? 1 : Math.max(1, next))
              }}
              className="w-20 rounded-xl border border-slate-200 px-2 py-1 text-sm"
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Total</p>
          <p className="text-2xl font-semibold text-slate-900">${total.toFixed(2)}</p>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-700"
        >
          Proceed to payment
        </button>
      </div>
    </motion.div>
  )
}

