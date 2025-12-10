import { motion } from 'framer-motion'
import { useCart } from '../../contexts/CartContext'

export const CartSummary = ({ onCheckout }) => {
  const { items, total, count, updateQuantity, removeItem, clearCart } = useCart()

  if (!items.length) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-3">
        <div>
          <p className="text-lg font-semibold text-gray-900">
            Shopping Cart ({count} {count === 1 ? 'item' : 'items'})
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-[#007185] hover:text-[#C7511F]"
        >
          Clear cart
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-gray-200 pb-4 last:border-0"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 rounded object-contain"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/80x80?text=No+Image'
              }}
            />
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.name}</p>
              <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Qty:</label>
              <select
                value={item.quantity}
                onChange={(event) => {
                  const next = Number(event.target.value)
                  updateQuantity(item.id, Number.isNaN(next) ? 1 : Math.max(1, next))
                }}
                className="rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#FFD814] focus:outline-none"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="text-sm text-[#007185] hover:text-[#C7511F]"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-gray-900">
              Subtotal ({count} {count === 1 ? 'item' : 'items'}):{' '}
              <span className="text-xl">${total.toFixed(2)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onCheckout}
            className="rounded-md bg-[#FFA41C] px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#FA8900]"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </motion.div>
  )
}

