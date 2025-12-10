import { motion } from 'framer-motion'

export const ProductCard = ({ product, actions }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="glass flex flex-col overflow-hidden rounded-2xl"
  >
    <div className="relative h-44 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="h-full w-full object-cover transition duration-300 hover:scale-105"
      />
      <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700">
        {product.brand}
      </span>
    </div>
    <div className="flex flex-1 flex-col gap-3 p-4">
      <div>
        <p className="text-lg font-semibold text-slate-900">{product.name}</p>
        <p className="text-sm text-slate-500">{product.category}</p>
      </div>
      <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between text-sm">
        <p className="text-xl font-bold text-brand-600">${product.price.toFixed(2)}</p>
        <p
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            product.quantity < 10 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {product.quantity} in stock
        </p>
      </div>
      {actions && <div className="mt-auto flex flex-wrap gap-2">{actions}</div>}
    </div>
  </motion.div>
)

