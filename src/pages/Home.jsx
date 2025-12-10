import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useProducts } from '../contexts/ProductContext'
import { useAuth } from '../contexts/AuthContext'
import { ProductCard } from '../components/products/ProductCard'
import { useCart } from '../contexts/CartContext'
import { useNotifications } from '../contexts/NotificationContext'
import { Footer } from '../components/layout/Footer'

export const Home = () => {
  const { products } = useProducts()
  const { user } = useAuth()
  const { addItem } = useCart()
  const notify = useNotifications()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, -50])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3])

  const featuredProducts = products.slice(0, 8)
  const dealsProducts = products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 6)
  const mobileProducts = products.filter((p) => p.category === 'Mobile').slice(0, 6)
  const clothingProducts = products.filter((p) => p.category === 'Clothing').slice(0, 6)
  const shoesProducts = products.filter((p) => p.category === 'Shoes').slice(0, 6)
  const electronicsProducts = products.filter((p) => p.category === 'Electronics').slice(0, 6)
  const accessoriesProducts = products.filter((p) => p.category === 'Accessories').slice(0, 6)
  const homeKitchenProducts = products.filter((p) => p.category === 'Home & Kitchen').slice(0, 6)
  const booksProducts = products.filter((p) => p.category === 'Books').slice(0, 6)
  const sportsProducts = products.filter((p) => p.category === 'Sports & Outdoors').slice(0, 6)
  const beautyProducts = products.filter((p) => p.category === 'Beauty & Personal Care').slice(0, 6)

  const handleAddToCart = (product) => {
    if (product.quantity <= 0) {
      notify.warning('This product is out of stock')
      return
    }
    addItem(product, 1)
  }

  const ProductRow = ({ title, products: rowProducts, linkText, linkTo, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className="bg-white py-4 sm:py-6"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h2>
          {linkTo && (
            <Link
              to={linkTo}
              className="text-sm text-[#007185] hover:text-[#C7511F] w-fit"
            >
              {linkText || 'See more'}
            </Link>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {rowProducts.map((product, index) => {
            const actions = []
            if (user?.role === 'Customer' || !user) {
              actions.push(
                <button
                  key="cart"
                  type="button"
                  disabled={product.quantity <= 0}
                  onClick={() => handleAddToCart(product)}
                  className="w-full rounded-md border border-[#D5D9D9] bg-[#FFD814] px-2 py-1.5 sm:px-3 sm:py-2 text-xs font-medium text-gray-900 shadow-sm hover:bg-[#F7CA00] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Add to Cart
                </button>
              )
            }
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5, z: 50 }}
                style={{ perspective: 1000 }}
              >
                <ProductCard product={product} actions={actions} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="bg-gray-100">
      {/* Hero Banner with 3D Effect */}
      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-7xl px-4 py-4 sm:py-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02, rotateX: 2 }}
          style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
          className="relative h-48 sm:h-64 md:h-80 overflow-hidden rounded-lg bg-gradient-to-r from-[#232f3e] to-[#37475a] shadow-2xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center text-white px-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-2 text-2xl sm:text-3xl md:text-4xl font-bold"
              >
                Welcome to Inventory Studio
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-sm sm:text-base md:text-lg"
              >
                Shop the best deals on electronics and accessories
              </motion.p>
            </div>
          </motion.div>
          {/* 3D Floating Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotateZ: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-10 right-10 w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-full blur-xl"
            style={{ transformStyle: 'preserve-3d' }}
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotateZ: [0, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute bottom-10 left-10 w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-full blur-xl"
            style={{ transformStyle: 'preserve-3d' }}
          />
        </motion.div>
      </motion.div>

      
      {featuredProducts.length > 0 && (
        <ProductRow
          title="Featured Products"
          products={featuredProducts}
          linkText="Shop now"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {dealsProducts.length > 0 && (
        <ProductRow
          title="Today's Deals"
          products={dealsProducts}
          linkText="See all deals"
          linkTo="/products"
          delay={0.2}
        />
      )}

      {mobileProducts.length > 0 && (
        <ProductRow
          title="Mobile Phones"
          products={mobileProducts}
          linkText="Shop Mobile Phones"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {clothingProducts.length > 0 && (
        <ProductRow
          title="Clothing"
          products={clothingProducts}
          linkText="Shop Clothing"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {shoesProducts.length > 0 && (
        <ProductRow
          title="Shoes"
          products={shoesProducts}
          linkText="Shop Shoes"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {electronicsProducts.length > 0 && (
        <ProductRow
          title="Electronics"
          products={electronicsProducts}
          linkText="Shop Electronics"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {accessoriesProducts.length > 0 && (
        <ProductRow
          title="Accessories"
          products={accessoriesProducts}
          linkText="Shop Accessories"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {homeKitchenProducts.length > 0 && (
        <ProductRow
          title="Home & Kitchen"
          products={homeKitchenProducts}
          linkText="Shop Home & Kitchen"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {booksProducts.length > 0 && (
        <ProductRow
          title="Books"
          products={booksProducts}
          linkText="Shop Books"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {sportsProducts.length > 0 && (
        <ProductRow
          title="Sports & Outdoors"
          products={sportsProducts}
          linkText="Shop Sports"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {beautyProducts.length > 0 && (
        <ProductRow
          title="Beauty & Personal Care"
          products={beautyProducts}
          linkText="Shop Beauty"
          linkTo="/products"
          delay={0.1}
        />
      )}

      {/* Sign in prompt for non-authenticated users */}
      {!user && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white py-8"
        >
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="mb-4 text-xl sm:text-2xl font-semibold text-gray-900">
              New to Inventory Studio?
            </h2>
            <Link
              to="/customer"
              className="inline-block rounded-md bg-[#FFD814] px-6 py-3 text-sm sm:text-base font-semibold text-gray-900 shadow-sm hover:bg-[#F7CA00]"
            >
              Create your account
            </Link>
          </div>
        </motion.div>
      )}

      <Footer />
    </div>
  )
}
