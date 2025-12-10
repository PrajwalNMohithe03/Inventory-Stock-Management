import { motion } from 'framer-motion'
import { useProducts } from '../contexts/ProductContext'
import { useAuth } from '../contexts/AuthContext'

const cards = [
  { title: 'Total products', key: 'total', color: 'from-brand-500 to-brand-600' },
  { title: 'Inventory value', key: 'value', color: 'from-emerald-500 to-emerald-600' },
  { title: 'Low stock items', key: 'low', color: 'from-amber-500 to-amber-600' },
]

export const Dashboard = () => {
  const { products } = useProducts()
  const { user } = useAuth()

  const stats = {
    total: products.length,
    value: products.reduce((sum, product) => sum + product.price * product.quantity, 0),
    low: products.filter((product) => product.quantity <= 10).length,
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Hello {user?.name ?? 'there'} 👋
        </h1>
        <p className="text-sm text-slate-500">
          Track inventory, manage products, and act on alerts with confidence.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}
          >
            <p className="text-sm opacity-80">{card.title}</p>
            <p className="mt-2 text-3xl font-bold">
              {card.key === 'value'
                ? `$${stats[card.key].toLocaleString()}`
                : stats[card.key]}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}