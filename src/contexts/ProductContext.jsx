import { createContext, useContext, useMemo, useState } from 'react'
import { useNotifications } from './NotificationContext'
import Barcode from '../assets/barcode scanner.jpg'
import Tab from '../assets/tab.jpg'
import Self from '../assets/self.jpg'

const ProductContext = createContext()
const PRODUCTS_KEY = 'stock-app-products'

const seedProducts = [
  {
    id: 'p-1',
    name: 'Wireless Barcode Scanner',
    brand: 'Inventra',
    category: 'Hardware',
    price: 129.99,
    quantity: 48,
    description: 'High-speed barcode scanner with 20-hour battery life.',
    image: Barcode,
  },
  {
    id: 'p-2',
    name: 'Inventory Tablet',
    brand: 'Stocky',
    category: 'Electronics',
    price: 449,
    quantity: 12,
    description: 'Rugged Android tablet with NFC for on-floor inventory checks.',
    image: Tab,
  },
  {
    id: 'p-3',
    name: 'Smart Shelf Sensor',
    brand: 'ShelfSense',
    category: 'IoT',
    price: 89.5,
    quantity: 6,
    description: 'Real-time shelf weight monitor with cloud sync.',
    image: Self,
  },
]

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 11)

const loadProducts = () => {
  if (typeof window === 'undefined') return seedProducts
  try {
    const stored = window.localStorage.getItem(PRODUCTS_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts))
    return seedProducts
  } catch (error) {
    console.error('Failed to load products', error)
    return seedProducts
  }
}

const persistProducts = (products) => {
  try {
    window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  } catch (error) {
    console.error('Failed to persist products', error)
  }
}

export const ProductProvider = ({ children }) => {
  const notify = useNotifications()
  const [products, setProducts] = useState(() => loadProducts())

  const updateProducts = (updater) => {
    setProducts((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      persistProducts(next)
      return next
    })
  }

  const addProduct = (product) => {
    const payload = {
      ...product,
      id: newId(),
      price: Number(product.price),
      quantity: Number(product.quantity),
    }
    updateProducts((current) => [payload, ...current])
    notify.success('Product added successfully')
  }

  const updateProduct = (productId, updates) => {
    updateProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? {
              ...product,
              ...updates,
              price: Number(updates.price ?? product.price),
              quantity: Number(updates.quantity ?? product.quantity),
            }
          : product
      )
    )
    notify.success('Product updated')
  }

  const deleteProduct = (productId) => {
    updateProducts((current) => current.filter((product) => product.id !== productId))
    notify.info('Product deleted')
  }

  const adjustStock = (productId, delta) => {
    let adjusted = false
    updateProducts((current) =>
      current.map((product) => {
        if (product.id !== productId) return product
        adjusted = true
        const nextQuantity = Math.max(product.quantity + delta, 0)
        return { ...product, quantity: nextQuantity }
      })
    )

    if (!adjusted) return

    if (delta > 0) {
      notify.success('Stock increased')
    } else {
      notify.warning('Stock decreased')
    }
  }

  const getProduct = (productId) => products.find((product) => product.id === productId)

  const value = useMemo(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      adjustStock,
      getProduct,
    }),
    [products]
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used inside ProductProvider')
  }
  return context
}