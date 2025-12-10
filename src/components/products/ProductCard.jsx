import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <span key={i} className="text-yellow-400">★</span>
      ))}
      {hasHalfStar && <span className="text-yellow-400">☆</span>}
      {[...Array(emptyStars)].map((_, i) => (
        <span key={i} className="text-gray-300">★</span>
      ))}
    </div>
  )
}

export const ProductCard = ({ product, actions, showActions = true }) => {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const inStock = product.quantity > 0
  const lowStock = product.quantity > 0 && product.quantity < 10

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute left-2 top-2 z-10 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
          -{discount}%
        </div>
      )}

      {/* Product Image */}
      <Link to={`/products/${product.id}`} className="mb-3 block">
        <div className="relative aspect-square overflow-hidden rounded bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'
            }}
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-1 flex-col">
        <Link to={`/products/${product.id}`} className="mb-1 line-clamp-2 text-sm text-gray-800 hover:text-[#C7511F]">
          {product.name}
        </Link>

        {/* Rating */}
        {product.rating && (
          <div className="mb-2 flex items-center gap-2">
            <StarRating rating={product.rating} />
            {product.reviews && (
              <span className="text-xs text-[#007185] hover:text-[#C7511F]">
                {product.reviews}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mb-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#B12704]">${product.price.toFixed(2)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="mb-3 text-xs">
          {!inStock ? (
            <span className="text-red-600 font-semibold">Out of Stock</span>
          ) : lowStock ? (
            <span className="text-orange-600 font-semibold">Only {product.quantity} left</span>
          ) : (
            <span className="text-green-600">In Stock</span>
          )}
        </div>

        {/* Prime Badge */}
        <div className="mb-3 text-xs text-[#007185] font-semibold">FREE Delivery</div>

        {/* Actions */}
        {showActions && actions && (
          <div className="mt-auto flex flex-col gap-2">{actions}</div>
        )}
      </div>
    </motion.div>
  )
}
