import { useState } from 'react'
import { motion } from 'framer-motion'
import { useProducts } from '../contexts/ProductContext'

export const StockUpdate = () => {
  const { products, adjustStock } = useProducts()
  const [selection, setSelection] = useState(products[0]?.id ?? '')
  const [delta, setDelta] = useState(1)

  const selectedProduct = products.find((product) => product.id === selection)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!selection) return
    adjustStock(selection, Number(delta))
    setDelta(1)
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Update stock</h2>
        <p className="text-sm text-slate-500">
          Increase or decrease inventory with visual confirmation feedback.
        </p>
      </div>
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 shadow-card"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-600">Product</label>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              value={selection}
              onChange={(event) => setSelection(event.target.value)}
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-600">Adjust quantity</label>
            <input
              type="number"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              value={delta}
              onChange={(event) => setDelta(event.target.value)}
              min={-100}
              max={100}
            />
          </div>
        </div>
        {selectedProduct && (
          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Current stock:{' '}
            <span className="font-semibold text-slate-900">{selectedProduct.quantity}</span>
          </div>
        )}
        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          className={`mt-6 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition ${
            Number(delta) >= 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
          }`}
        >
          Apply change
        </motion.button>
      </motion.form>
    </section>
  )
}

