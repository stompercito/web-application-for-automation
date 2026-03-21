import { createContext, useContext, useState } from 'react'
import { useVersion } from './VersionContext'
import { addToCartApi } from '../api/mockApi'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const { version } = useVersion()

  const addToCart = async (product) => {
    const result = await addToCartApi(product.id, version)
    // V2 BUG: API returns 500 but UI shows success anyway
    // In V2, result.status === 500 but we don't check it
    if (version === 2) {
      // Silently ignore the API error - UI shows success anyway
      setCart(prev => {
        const existing = prev.find(item => item.id === product.id)
        if (existing) {
          return prev.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
        return [...prev, { ...product, quantity: 1 }]
      })
      return { success: true } // BUG: returns success even though API failed
    }
    
    if (result.status === 200) {
      setCart(prev => {
        const existing = prev.find(item => item.id === product.id)
        if (existing) {
          return prev.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
        return [...prev, { ...product, quantity: 1 }]
      })
      return { success: true }
    }
    return { success: false, error: result.error }
  }

  const removeFromCart = (productId) => {
    if (version === 2) {
      // V2 BUG: removes the first item instead of the specified one
      setCart(prev => prev.slice(1))
      return
    }
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => setCart([])

  const cartTotal = cart.reduce((sum, item) => {
    if (version === 2) {
      // V2 BUG: price * quantity^2 instead of price * quantity
      return sum + item.price * (item.quantity * item.quantity)
    }
    return sum + item.price * item.quantity
  }, 0)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
