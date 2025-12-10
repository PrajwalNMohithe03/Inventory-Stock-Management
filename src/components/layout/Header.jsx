import { motion } from 'framer-motion'

export const Header = () => (
  <motion.header
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-wrap items-center justify-between gap-4 border-b border-white/60 bg-white/80 px-6 py-4 shadow-sm backdrop-blur"
  >
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-card">
        <span className="text-xl font-bold">IS</span>
      </div>
      <div>
        <p className="text-lg font-semibold text-slate-900 backdrop-blur-0">Inventory Studio</p>
        <p className="text-sm text-slate-500">Smart stock </p>
      </div>
    </div>
  </motion.header>
)

