import { motion } from 'framer-motion'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { useProducts } from '../contexts/ProductContext'

const threshold = 10

export const LowStockAlerts = () => {
  const { products } = useProducts()
  const lowStock = products.filter((product) => product.quantity <= threshold)

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Low stock alerts</h2>
        <p className="text-sm text-slate-500">
          Products below {threshold} units trigger a warning. Refresh after updates.
        </p>
      </div>
      {lowStock.length === 0 ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-700">
          Everything looks great. No low stock items.
        </div>
      ) : (
        <div className="space-y-4">
          {lowStock.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 rounded-3xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-700"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <ExclamationTriangleIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-amber-900">{product.name}</p>
                <p>
                  {product.quantity} units left · Last known price ${product.price.toFixed(2)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}

