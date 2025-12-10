import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const fieldClass =
  'w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#FFD814] focus:outline-none focus:ring-2 focus:ring-[#FFD814]'

export const PaymentModal = ({
  open,
  items = [],
  mode = 'single',
  editableQuantity = false,
  onChangeQuantity,
  onClose,
  onConfirm,
}) => {
  const [formState, setFormState] = useState({
    name: '',
    card: '',
    expiry: '',
    cvv: '',
  })
  const [localItems, setLocalItems] = useState(items)

  useEffect(() => {
    if (open) {
      setLocalItems(items)
      setFormState({ name: '', card: '', expiry: '', cvv: '' })
    }
  }, [open, items])

  const handleQuantityChange = (itemId, newQuantity) => {
    const updatedItems = localItems.map((item) =>
      item.id === itemId ? { ...item, quantity: Math.max(1, newQuantity) } : item
    )
    setLocalItems(updatedItems)
    if (onChangeQuantity && editableQuantity && localItems.length === 1) {
      onChangeQuantity(newQuantity)
    }
  }

  const total = useMemo(
    () => localItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [localItems]
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!localItems.length) return
    onConfirm?.({
      ...formState,
      total,
      mode,
      items: localItems,
    })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.form
            onSubmit={handleSubmit}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="w-full max-w-2xl rounded-lg bg-white p-4 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  {mode === 'cart' ? 'Checkout' : 'Quick Buy'}
                </h3>
                <p className="text-sm text-gray-500">Complete your purchase</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                ✕ Close
              </button>
            </div>

            <div className="mb-6 space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
              {localItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded object-contain bg-white p-2"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=No+Image'
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                    <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 whitespace-nowrap">Qty:</span>
                    {editableQuantity && localItems.length === 1 ? (
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(event) =>
                          handleQuantityChange(item.id, Number(event.target.value))
                        }
                        className="w-20 rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#FFD814] focus:outline-none"
                      />
                    ) : (
                      <span className="rounded bg-white border border-gray-300 px-3 py-1 text-sm font-semibold whitespace-nowrap">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="font-semibold text-gray-900 whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6 space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">Payment Information</h4>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Card holder name
                </label>
                <input
                  name="name"
                  className={fieldClass}
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Card number</label>
                <input
                  name="card"
                  type="text"
                  maxLength={19}
                  className={fieldClass}
                  value={formState.card}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Expiry Date
                  </label>
                  <input
                    name="expiry"
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    className={fieldClass}
                    value={formState.expiry}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">CVV</label>
                  <input
                    name="cvv"
                    type="text"
                    maxLength={4}
                    className={fieldClass}
                    value={formState.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Subtotal</p>
                  <p className="text-3xl font-bold text-gray-900">${total.toFixed(2)}</p>
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-[#FFA41C] px-6 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#FA8900]"
              >
                Complete Purchase
              </button>
              <p className="mt-3 text-center text-xs text-gray-500">
                This is a demo. No actual payment will be processed.
              </p>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}