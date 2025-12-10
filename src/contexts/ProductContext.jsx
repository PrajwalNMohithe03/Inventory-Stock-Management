import { createContext, useContext, useMemo, useState } from 'react'
import { useNotifications } from './NotificationContext'
import Barcode from '../assets/barcode scanner.jpg'
import Tab from '../assets/tab.jpg'
import Self from '../assets/self.jpg'

const ProductContext = createContext()
const PRODUCTS_KEY = 'stock-app-products'

const seedProducts = [
  // Electronics - Mobile Phones
  {
    id: 'p-mobile-1',
    name: 'Smartphone Pro Max 256GB',
    brand: 'TechPhone',
    category: 'Mobile',
    price: 899.99,
    originalPrice: 1099.99,
    quantity: 15,
    rating: 4.8,
    reviews: 1234,
    description: 'Latest flagship smartphone with 5G, triple camera system, and all-day battery.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  },
  {
    id: 'p-mobile-2',
    name: 'Budget Smartphone 128GB',
    brand: 'ValueMobile',
    category: 'Mobile',
    price: 249.99,
    originalPrice: 299.99,
    quantity: 42,
    rating: 4.5,
    reviews: 567,
    description: 'Affordable smartphone with great camera and long battery life.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  },
  {
    id: 'p-mobile-3',
    name: 'Gaming Phone 512GB',
    brand: 'GameMobile',
    category: 'Mobile',
    price: 699.99,
    originalPrice: 849.99,
    quantity: 8,
    rating: 4.7,
    reviews: 892,
    description: 'High-performance gaming phone with 120Hz display and advanced cooling.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  },
  // Clothing - Shirts
  {
    id: 'p-cloth-1',
    name: 'Classic Cotton T-Shirt',
    brand: 'FashionWear',
    category: 'Clothing',
    price: 19.99,
    originalPrice: 29.99,
    quantity: 156,
    rating: 4.6,
    reviews: 2341,
    description: '100% cotton t-shirt, comfortable fit, available in multiple colors.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
  },
  {
    id: 'p-cloth-2',
    name: 'Formal Dress Shirt',
    brand: 'BusinessWear',
    category: 'Clothing',
    price: 39.99,
    originalPrice: 59.99,
    quantity: 78,
    rating: 4.4,
    reviews: 456,
    description: 'Premium cotton dress shirt, perfect for office and formal occasions.',
    image: 'https://images.unsplash.com/photo-1594938291221-94f18ba7b472?w=400',
  },
  {
    id: 'p-cloth-3',
    name: 'Hooded Sweatshirt',
    brand: 'ComfortWear',
    category: 'Clothing',
    price: 34.99,
    originalPrice: 49.99,
    quantity: 92,
    rating: 4.5,
    reviews: 678,
    description: 'Warm and cozy hooded sweatshirt, perfect for casual wear.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
  },
  {
    id: 'p-cloth-4',
    name: 'Denim Jeans',
    brand: 'DenimCo',
    category: 'Clothing',
    price: 49.99,
    originalPrice: 79.99,
    quantity: 134,
    rating: 4.6,
    reviews: 1892,
    description: 'Classic fit denim jeans, durable and comfortable.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
  },
  {
    id: 'p-cloth-5',
    name: 'Running Shorts',
    brand: 'SportWear',
    category: 'Clothing',
    price: 24.99,
    originalPrice: 34.99,
    quantity: 67,
    rating: 4.3,
    reviews: 234,
    description: 'Lightweight running shorts with moisture-wicking fabric.',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400',
  },
  {
    id: 'p-cloth-6',
    name: 'Leather Jacket',
    brand: 'StyleCo',
    category: 'Clothing',
    price: 149.99,
    originalPrice: 199.99,
    quantity: 23,
    rating: 4.7,
    reviews: 567,
    description: 'Genuine leather jacket with classic design.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
  },
  // Shoes
  {
    id: 'p-shoe-1',
    name: 'Running Shoes',
    brand: 'RunFast',
    category: 'Shoes',
    price: 79.99,
    originalPrice: 119.99,
    quantity: 45,
    rating: 4.6,
    reviews: 1234,
    description: 'Comfortable running shoes with cushioned sole and breathable mesh.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: 'p-shoe-2',
    name: 'Casual Sneakers',
    brand: 'WalkEasy',
    category: 'Shoes',
    price: 59.99,
    originalPrice: 89.99,
    quantity: 89,
    rating: 4.5,
    reviews: 892,
    description: 'Stylish casual sneakers perfect for everyday wear.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: 'p-shoe-3',
    name: 'Formal Dress Shoes',
    brand: 'ElegantStep',
    category: 'Shoes',
    price: 89.99,
    originalPrice: 129.99,
    quantity: 34,
    rating: 4.4,
    reviews: 456,
    description: 'Classic leather dress shoes for formal occasions.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
  },
  {
    id: 'p-shoe-4',
    name: 'Hiking Boots',
    brand: 'TrailMaster',
    category: 'Shoes',
    price: 129.99,
    originalPrice: 179.99,
    quantity: 18,
    rating: 4.7,
    reviews: 234,
    description: 'Durable hiking boots with waterproof protection.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  // Home & Kitchen
  {
    id: 'p-home-1',
    name: 'Coffee Maker',
    brand: 'BrewMaster',
    category: 'Home & Kitchen',
    price: 79.99,
    originalPrice: 99.99,
    quantity: 56,
    rating: 4.5,
    reviews: 1234,
    description: 'Programmable coffee maker with 12-cup capacity.',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
  },
  {
    id: 'p-home-2',
    name: 'Air Fryer',
    brand: 'CookEasy',
    category: 'Home & Kitchen',
    price: 89.99,
    originalPrice: 129.99,
    quantity: 42,
    rating: 4.6,
    reviews: 892,
    description: '5.5L air fryer with digital display and multiple cooking modes.',
    image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=400',
  },
  {
    id: 'p-home-3',
    name: 'Blender Pro',
    brand: 'BlendTech',
    category: 'Home & Kitchen',
    price: 69.99,
    originalPrice: 99.99,
    quantity: 38,
    rating: 4.4,
    reviews: 567,
    description: 'High-speed blender with 1000W motor and glass jar.',
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400',
  },
  {
    id: 'p-home-4',
    name: 'Bed Sheet Set',
    brand: 'ComfortHome',
    category: 'Home & Kitchen',
    price: 34.99,
    originalPrice: 49.99,
    quantity: 124,
    rating: 4.5,
    reviews: 1892,
    description: 'Soft cotton bed sheet set, includes fitted sheet, flat sheet, and pillowcases.',
    image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400',
  },
  {
    id: 'p-home-5',
    name: 'Kitchen Knife Set',
    brand: 'SharpEdge',
    category: 'Home & Kitchen',
    price: 59.99,
    originalPrice: 89.99,
    quantity: 67,
    rating: 4.6,
    reviews: 456,
    description: '8-piece stainless steel knife set with wooden block.',
    image: 'https://images.unsplash.com/photo-1594736797933-d0cbc0e0e3a0?w=400',
  },
  // Books
  {
    id: 'p-book-1',
    name: 'The Complete Guide to React',
    brand: 'TechBooks',
    category: 'Books',
    price: 29.99,
    originalPrice: 39.99,
    quantity: 89,
    rating: 4.7,
    reviews: 234,
    description: 'Comprehensive guide to React development with practical examples.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
  },
  {
    id: 'p-book-2',
    name: 'JavaScript Mastery',
    brand: 'CodeBooks',
    category: 'Books',
    price: 24.99,
    originalPrice: 34.99,
    quantity: 156,
    rating: 4.6,
    reviews: 567,
    description: 'Learn JavaScript from basics to advanced concepts.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
  },
  {
    id: 'p-book-3',
    name: 'Fiction Novel: The Journey',
    brand: 'StoryBooks',
    category: 'Books',
    price: 14.99,
    originalPrice: 19.99,
    quantity: 234,
    rating: 4.5,
    reviews: 1234,
    description: 'Bestselling fiction novel with captivating storyline.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
  },
  // Sports & Outdoors
  {
    id: 'p-sport-1',
    name: 'Yoga Mat',
    brand: 'FitLife',
    category: 'Sports & Outdoors',
    price: 24.99,
    originalPrice: 34.99,
    quantity: 178,
    rating: 4.5,
    reviews: 892,
    description: 'Non-slip yoga mat with carrying strap, 6mm thickness.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8af5?w=400',
  },
  {
    id: 'p-sport-2',
    name: 'Dumbbell Set 20kg',
    brand: 'StrengthPro',
    category: 'Sports & Outdoors',
    price: 79.99,
    originalPrice: 119.99,
    quantity: 34,
    rating: 4.6,
    reviews: 456,
    description: 'Adjustable dumbbell set with weight plates and storage rack.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
  },
  {
    id: 'p-sport-3',
    name: 'Bicycle Helmet',
    brand: 'SafeRide',
    category: 'Sports & Outdoors',
    price: 39.99,
    originalPrice: 59.99,
    quantity: 67,
    rating: 4.4,
    reviews: 234,
    description: 'Safety-certified bicycle helmet with adjustable fit system.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
  {
    id: 'p-sport-4',
    name: 'Tennis Racket',
    brand: 'ProTennis',
    category: 'Sports & Outdoors',
    price: 89.99,
    originalPrice: 129.99,
    quantity: 23,
    rating: 4.5,
    reviews: 189,
    description: 'Professional tennis racket with carbon fiber frame.',
    image: 'https://images.unsplash.com/photo-1622163642998-8f7701e4c0a5?w=400',
  },
  // Beauty & Personal Care
  {
    id: 'p-beauty-1',
    name: 'Skincare Set',
    brand: 'GlowCare',
    category: 'Beauty & Personal Care',
    price: 49.99,
    originalPrice: 79.99,
    quantity: 89,
    rating: 4.6,
    reviews: 1234,
    description: 'Complete skincare set with cleanser, toner, and moisturizer.',
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400',
  },
  {
    id: 'p-beauty-2',
    name: 'Electric Toothbrush',
    brand: 'CleanSmile',
    category: 'Beauty & Personal Care',
    price: 34.99,
    originalPrice: 49.99,
    quantity: 156,
    rating: 4.5,
    reviews: 892,
    description: 'Rechargeable electric toothbrush with multiple cleaning modes.',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400',
  },
  {
    id: 'p-beauty-3',
    name: 'Hair Dryer',
    brand: 'StylePro',
    category: 'Beauty & Personal Care',
    price: 39.99,
    originalPrice: 59.99,
    quantity: 78,
    rating: 4.4,
    reviews: 567,
    description: 'Professional hair dryer with ionic technology and multiple heat settings.',
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400',
  },
  // Original Electronics & Accessories
  {
    id: 'p-1',
    name: 'Wireless Barcode Scanner',
    brand: 'Inventra',
    category: 'Electronics',
    price: 129.99,
    originalPrice: 159.99,
    quantity: 48,
    rating: 4.5,
    reviews: 234,
    description: 'High-speed barcode scanner with 20-hour battery life.',
    image: Barcode,
  },
  {
    id: 'p-2',
    name: 'Inventory Tablet',
    brand: 'Stocky',
    category: 'Electronics',
    price: 449.0,
    originalPrice: 599.0,
    quantity: 12,
    rating: 4.7,
    reviews: 89,
    description: 'Rugged Android tablet with NFC for on-floor inventory checks.',
    image: Tab,
  },
  {
    id: 'p-3',
    name: 'Smart Shelf Sensor',
    brand: 'ShelfSense',
    category: 'IoT',
    price: 89.5,
    originalPrice: 119.99,
    quantity: 6,
    rating: 4.3,
    reviews: 156,
    description: 'Real-time shelf weight monitor with cloud sync.',
    image: Self,
  },
  {
    id: 'p-4',
    name: 'Laptop Stand Adjustable',
    brand: 'ErgoTech',
    category: 'Accessories',
    price: 34.99,
    originalPrice: 49.99,
    quantity: 25,
    rating: 4.6,
    reviews: 342,
    description: 'Ergonomic aluminum laptop stand with height adjustment.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 'p-5',
    name: 'Wireless Mouse',
    brand: 'TechPro',
    category: 'Accessories',
    price: 24.99,
    originalPrice: 34.99,
    quantity: 67,
    rating: 4.4,
    reviews: 567,
    description: 'Ergonomic wireless mouse with 2.4GHz connectivity.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
  },
  {
    id: 'p-6',
    name: 'Mechanical Keyboard',
    brand: 'KeyMaster',
    category: 'Electronics',
    price: 89.99,
    originalPrice: 129.99,
    quantity: 18,
    rating: 4.8,
    reviews: 423,
    description: 'RGB backlit mechanical keyboard with Cherry MX switches.',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
  },
  {
    id: 'p-7',
    name: 'USB-C Hub',
    brand: 'ConnectPro',
    category: 'Accessories',
    price: 45.99,
    originalPrice: 59.99,
    quantity: 34,
    rating: 4.5,
    reviews: 278,
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400',
  },
  {
    id: 'p-8',
    name: 'Webcam HD 1080p',
    brand: 'VisionCam',
    category: 'Electronics',
    price: 79.99,
    originalPrice: 99.99,
    quantity: 22,
    rating: 4.6,
    reviews: 189,
    description: 'Full HD webcam with auto-focus and built-in microphone.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400',
  },
  {
    id: 'p-9',
    name: 'Monitor Stand',
    brand: 'DeskMax',
    category: 'Accessories',
    price: 39.99,
    originalPrice: 54.99,
    quantity: 41,
    rating: 4.4,
    reviews: 234,
    description: 'Dual monitor stand with gas spring arms and cable management.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 'p-10',
    name: 'Noise Cancelling Headphones',
    brand: 'AudioMax',
    category: 'Electronics',
    price: 199.99,
    originalPrice: 299.99,
    quantity: 15,
    rating: 4.7,
    reviews: 678,
    description: 'Premium wireless headphones with active noise cancellation.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p-11',
    name: 'Desk Lamp LED',
    brand: 'BrightLight',
    category: 'Accessories',
    price: 29.99,
    originalPrice: 39.99,
    quantity: 52,
    rating: 4.3,
    reviews: 145,
    description: 'Adjustable LED desk lamp with touch control and USB charging.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p-12',
    name: 'External SSD 1TB',
    brand: 'FastDrive',
    category: 'Electronics',
    price: 129.99,
    originalPrice: 179.99,
    quantity: 28,
    rating: 4.8,
    reviews: 456,
    description: 'Portable SSD with USB-C and 1050MB/s read speed.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
  },
  {
    id: 'p-13',
    name: 'Phone Stand',
    brand: 'MobilePro',
    category: 'Accessories',
    price: 14.99,
    originalPrice: 19.99,
    quantity: 73,
    rating: 4.2,
    reviews: 89,
    description: 'Adjustable phone stand compatible with all smartphones.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 'p-14',
    name: 'Smart Watch',
    brand: 'TimeTech',
    category: 'Electronics',
    price: 249.99,
    originalPrice: 349.99,
    quantity: 9,
    rating: 4.6,
    reviews: 234,
    description: 'Fitness tracker with heart rate monitor and GPS.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: 'p-15',
    name: 'Cable Organizer',
    brand: 'CableMax',
    category: 'Accessories',
    price: 12.99,
    originalPrice: 16.99,
    quantity: 86,
    rating: 4.1,
    reviews: 67,
    description: 'Cable management system with adhesive clips and ties.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400',
  },
  {
    id: 'p-16',
    name: 'Gaming Mouse Pad',
    brand: 'GameZone',
    category: 'Accessories',
    price: 19.99,
    originalPrice: 24.99,
    quantity: 58,
    rating: 4.5,
    reviews: 312,
    description: 'Large RGB gaming mouse pad with smooth surface.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
  },
  {
    id: 'p-17',
    name: 'USB Flash Drive 128GB',
    brand: 'DataStore',
    category: 'Electronics',
    price: 18.99,
    originalPrice: 24.99,
    quantity: 94,
    rating: 4.4,
    reviews: 423,
    description: 'High-speed USB 3.0 flash drive with metal casing.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
  },
  {
    id: 'p-18',
    name: 'Bluetooth Speaker',
    brand: 'SoundWave',
    category: 'Electronics',
    price: 59.99,
    originalPrice: 79.99,
    quantity: 31,
    rating: 4.5,
    reviews: 189,
    description: 'Portable Bluetooth speaker with 360° sound and waterproof design.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
  },
  {
    id: 'p-19',
    name: 'Laptop Sleeve',
    brand: 'ProtectCase',
    category: 'Accessories',
    price: 24.99,
    originalPrice: 34.99,
    quantity: 47,
    rating: 4.3,
    reviews: 156,
    description: 'Neoprene laptop sleeve with extra padding and front pocket.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 'p-20',
    name: 'Wireless Charger',
    brand: 'ChargeMax',
    category: 'Accessories',
    price: 34.99,
    originalPrice: 44.99,
    quantity: 39,
    rating: 4.4,
    reviews: 267,
    description: 'Fast wireless charging pad compatible with Qi-enabled devices.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400',
  },
]

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 11)

const PRODUCTS_VERSION = '2.0' // Increment when seed products are updated
const PRODUCTS_VERSION_KEY = 'stock-app-products-version'

const loadProducts = () => {
  if (typeof window === 'undefined') return seedProducts
  try {
    const storedVersion = window.localStorage.getItem(PRODUCTS_VERSION_KEY)
    const stored = window.localStorage.getItem(PRODUCTS_KEY)
    
    // If version doesn't match or no stored products, use seed products
    if (storedVersion !== PRODUCTS_VERSION || !stored) {
      window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts))
      window.localStorage.setItem(PRODUCTS_VERSION_KEY, PRODUCTS_VERSION)
      return seedProducts
    }
    
    // Return stored products if version matches
    const parsed = JSON.parse(stored)
    return parsed
  } catch (error) {
    console.error('Failed to load products', error)
    // On error, reset to seed products
    window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts))
    window.localStorage.setItem(PRODUCTS_VERSION_KEY, PRODUCTS_VERSION)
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
