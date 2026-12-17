import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'

const CartContext = createContext(null)
const STORAGE_KEY = 'gcm-cart-v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...prev, { id: product.id, qty }]
    })
    setIsOpen(true)
  }

  const removeItem = (id) => setItems((prev) => prev.filter((item) => item.id !== id))

  const setQty = (id, qty) => {
    if (qty < 1) return removeItem(id)
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)))
  }

  const clearCart = () => setItems([])

  const detailed = useMemo(
    () =>
      items
        .map((item) => {
          const product = products.find((p) => p.id === item.id)
          return product ? { ...item, product } : null
        })
        .filter(Boolean),
    [items],
  )

  const count = detailed.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = detailed.reduce((sum, item) => sum + item.product.price * item.qty, 0)

  return (
    <CartContext.Provider
      value={{
        items: detailed,
        count,
        subtotal,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        setQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
