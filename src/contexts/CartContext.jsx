import { createContext, useContext, useMemo, useState } from 'react'
import { useNotifications } from './NotificationContext'

const CartContext = createContext()
const CART_KEY = 'stock-app-cart'

const loadCart = () => {
  if (typeof window === 'undefined') return[]
  try{
    const stored = window.localStorage.getItem(CART_KEY)
    return stored ? JSON.parse(stored) : []
  } catch(error){
    console.error('Failed to load cart',error)
    return []
  }
}
const persistCart = (items) => {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  }catch (error) {
    console.error('Failed to persist  cart',error)
  }
}
export const CartProvider = ({ children }) => {
  const notify = useNotifications()
  const [items, setItems] = useState(() => loadCart())

  const updateItems = (updater) => {
    setItems((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      persistCart(next)
      return next
    })
  }

  const addItem = (product, quantity = 1) => {
    if (!product || quantity <= 0) return
    updateItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, 999) }
            : item
        )
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price),
          quantity,
          image: product.image,
        },
      ]
    })
    notify.success('Added to cart')
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0 || Number.isNaN(quantity)) {
      removeItem(productId)
      return
    }
    const safeQuantity = Math.max(1, Math.floor(quantity))
    updateItems((current) =>
      current.map((item) => (item.id === productId ? { ...item, quantity: safeQuantity } : item))
    )
  }

  const removeItem = (productId) => {
    updateItems((current) => current.filter((item) => item.id !== productId))
  }

  const clearCart = () => {
    updateItems([])
  }

  const value = useMemo(() => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const count = items.reduce((sum, item) => sum + item.quantity, 0)

    return {
      items,
      total,
      count,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}                                                                                                                                                                                      