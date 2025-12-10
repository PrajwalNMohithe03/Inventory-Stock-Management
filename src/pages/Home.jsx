import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import storeImage from '../assets/shop1.jpg'
import { Footer } from '../components/layout/Footer'

  <img src={storeImage} alt="Modern retail store" className="h-full w-full object-cover" />


const features = [
]

export const Home = () => (
  <div className="space-y-16">
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex rounded-full border border-brand-100 bg-brand-50 px-4 py-1 text-xs font-semibold text-brand-700"
        >
          Smarter retail, one dashboard away
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl"
        >
          Inventory Studio keeps every shelf stocked, every customer delighted.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg text-slate-600"
        >
    welcome to our store 
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            to="/admin"
            className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-700"
          >
            Admin portal
          </Link>
          <Link
            to="/dealer"
            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            Dealer portal
          </Link>
          <Link
            to="/customer"
            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            Customer portal
          </Link>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass overflow-hidden rounded-3xl shadow-card"
      >
        <img src={storeImage} alt="Modern retail store" className="h-full w-full object-cover" />
      </motion.div>
    </section>

    <section className="glass rounded-3xl p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-slate-900">Why teams love Inventory Studio</h2>
        <p className="text-sm text-slate-500">All items are in one Store.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>

    <Footer />
  </div>
)