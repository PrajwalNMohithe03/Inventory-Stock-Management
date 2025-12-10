import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const fieldClass =
  'w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100'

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

  useEffect(() => {
    if (!open) {
      setFormState({ name: '', card: '', expiry: '', cvv: '' })
    }
  }, [open])

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!items.length) return
    onConfirm?.({
      ...formState,
      total,
      mode,
    })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={handleSubmit}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="glass w-full max-w-lg rounded-3xl p-6 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {mode === 'cart' ? 'Cart payment' : 'Quick buy'}
                </h3>
                <p className="text-sm text-slate-500">All payments are simulated.</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-2xl border border-slate-100 bg-white/70 p-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-2xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-500">Qty</span>
                    {editableQuantity && items.length === 1 ? (
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(event) => onChangeQuantity?.(Number(event.target.value))}
                        className="w-20 rounded-xl border border-slate-200 px-2 py-1 text-sm"
                      />
                    ) : (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-semibold text-slate-600">Card holder name</label>
                <input
                  name="name"
                  className={fieldClass}
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-600">Card number</label>
                <input
                  name="card"
                  maxLength={16}
                  className={fieldClass}
                  value={formState.card}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Expiry</label>
                  <input
                    name="expiry"
                    placeholder="MM/YY"
                    maxLength={4}
                    className={fieldClass}
                    value={formState.expiry}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div> 
                  <label className="text-sm font-semibold text-slate-600">CVV</label>
                  <input
                    name="cvv"
                    maxLength={3}
                    className={fieldClass}
                    value={formState.cvv}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total to pay</p>
                <p className="text-2xl font-semibold text-slate-900">
                  ${total.toFixed(2)}
                </p>
              </div>
              <button
                type="submit"
                className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-700"
              >
                Pay now
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}