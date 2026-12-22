import { createContext, useContext } from 'react'

export type CartItem = {
  productId: number
  quantity: number
}


export const CartContext = createContext<{
  items: CartItem[]
  addToCart: (productId: number) => void
} | null>(null)

export function useCart() {
  const cart = useContext(CartContext)

  if (!cart) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return cart
}