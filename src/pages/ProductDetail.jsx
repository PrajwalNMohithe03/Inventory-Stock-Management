import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useProducts } from '../contexts/ProductContext'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useNotifications } from '../contexts/NotificationContext'
import { PaymentModal } from '../components/cart/PaymentModal'
import { StarRating } from '../components/products/ProductCard'

export const ProductDetail = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { getProduct, adjustStock } = useProducts()
  const { user } = useAuth()
  const { addItem } = useCart()
  const notify = useNotifications()
  const [quantity, setQuantity] = useState(1)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [purchaseItem, setPurchaseItem] = useState(null)

  const product = getProduct(productId)

  if (!product) {
    return (
      <div className="bg-gray-100 py-12">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Product not found</h1>
          <Link to="/products" className="mt-4 inline-block text-[#007185] hover:text-[#C7511F]">
            Back to products
          </Link>
        </div>
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const inStock = product.quantity > 0
  const lowStock = product.quantity > 0 && product.quantity < 10

  const handleAddToCart = () => {
    if (!inStock) {
      notify.warning('This product is out of stock')
      return
    }
    if (quantity > product.quantity) {
      notify.error(`Only ${product.quantity} units available`)
      return
    }
    addItem(product, quantity)
  }

  const handleBuyNow = () => {
    if (!inStock) {
      notify.warning('This product is out of stock')
      return
    }
    if (quantity > product.quantity) {
      notify.error(`Only ${product.quantity} units available`)
      return
    }
    setPurchaseItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    })
    setPaymentOpen(true)
  }

  const handleQuantityChange = (newQuantity) => {
    const safeQuantity = Math.max(1, Math.min(newQuantity, product.quantity))
    setQuantity(safeQuantity)
  }

  const handlePaymentConfirm = (data) => {
    const itemsToProcess = data?.items || (purchaseItem ? [purchaseItem] : [])
    if (!itemsToProcess.length) return

    for (const item of itemsToProcess) {
      const product = getProduct(item.id)
      if (!product) {
        notify.error('Product unavailable')
        return
      }
      if (product.quantity < item.quantity) {
        notify.error(`Only ${product.quantity} left for ${product.name}`)
        return
      }
    }

    itemsToProcess.forEach((item) => {
      adjustStock(item.id, -item.quantity)
    })

    setPaymentOpen(false)
    setPurchaseItem(null)
    notify.success('Payment confirmed! Order placed successfully.')
    navigate('/products')
  }

  return (
    <div className="bg-gray-100 py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4">

        <div className="mb-4 text-xs sm:text-sm text-gray-600">
          <Link to="/" className="hover:text-[#C7511F]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[#C7511F]">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 truncate block sm:inline">{product.name}</span>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
      
          <div className="bg-white p-4 sm:p-6 rounded-lg">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-4"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'
                }}
              />
              {discount > 0 && (
                <div className="absolute left-2 top-2 sm:left-4 sm:top-4 rounded bg-red-600 px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm font-bold text-white">
                  -{discount}% OFF
                </div>
              )}
            </div>
          </div>

     
          <div className="space-y-4">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">{product.name}</h1>
              <p className="mt-2 text-base sm:text-lg text-gray-600">{product.brand}</p>
            </div>

     
            {product.rating && (
              <div className="flex items-center gap-3">
                <StarRating rating={product.rating} />
                <span className="text-sm text-[#007185] hover:text-[#C7511F]">
                  {product.reviews} ratings
                </span>
              </div>
            )}

            
            <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#B12704]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-lg sm:text-xl text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-xs sm:text-sm text-green-600 font-semibold">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            
            <div className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
              <div className="mb-4">
                {!inStock ? (
                  <span className="text-lg font-semibold text-red-600">Out of Stock</span>
                ) : lowStock ? (
                  <span className="text-lg font-semibold text-orange-600">
                    Only {product.quantity} left in stock
                  </span>
                ) : (
                  <span className="text-lg font-semibold text-green-600">In Stock</span>
                )}
              </div>

                   {inStock && (
                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-gray-700">Quantity:</label>
                  <select
                    value={quantity}
                    onChange={(e) => handleQuantityChange(Number(e.target.value))}
                    className="rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#FFD814] focus:outline-none focus:ring-1 focus:ring-[#FFD814]"
                  >
                    {[...Array(Math.min(product.quantity, 10))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(user?.role === 'Customer' || !user) && (
                <div className="space-y-3">
                  <button
                    type="button"
                    disabled={!inStock}
                    onClick={handleAddToCart}
                    className="w-full rounded-md border border-[#D5D9D9] bg-[#FFD814] px-4 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-[#F7CA00] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    disabled={!inStock}
                    onClick={handleBuyNow}
                    className="w-full rounded-md bg-[#FFA41C] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#FA8900] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Buy Now
                  </button>
                </div>
              )}

              {user?.role === 'Admin' && (
                <Link
                  to={`/products/${product.id}/edit`}
                  className="block w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Edit Product
                </Link>
              )}
            </div>

        
            <div className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-600">
                <span className="font-semibold text-[#007185]">FREE Delivery</span> on orders over
                $25
              </p>
              <p className="mt-2 text-xs sm:text-sm text-gray-600">
                Usually ships within 2-3 business days
              </p>
            </div>
          </div>
        </div>

       
        <div className="mt-6 sm:mt-8 rounded-lg border border-gray-200 bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-lg sm:text-xl font-semibold text-gray-900">Product Description</h2>
          <p className="text-sm sm:text-base text-gray-700">{product.description}</p>
          <div className="mt-4">
            <p className="text-xs sm:text-sm text-gray-600">
              <span className="font-semibold">Category:</span> {product.category}
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              <span className="font-semibold">Brand:</span> {product.brand}
            </p>
          </div>
        </div>
      </div>


      <PaymentModal
        open={paymentOpen}
        items={purchaseItem ? [purchaseItem] : []}
        mode="single"
        editableQuantity={true}
        onChangeQuantity={handleQuantityChange}
        onClose={() => {
          setPaymentOpen(false)
          setPurchaseItem(null)
        }}
        onConfirm={handlePaymentConfirm}
      />
    </div>
  )
}

