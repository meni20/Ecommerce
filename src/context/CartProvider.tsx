import { type ReactNode, useState } from 'react'
import {CartContext, type CartItem } from './CartContext'

export default function CartProvider({children }: {children: ReactNode }) {
    const[items, setItems] = useState<CartItem[]>([])
    
    function addToCart(productId: number){
        setItems((currentItems) =>  {
    const isInCart = currentItems.some(
        (item) => item.productId === productId
    )
    if (!isInCart) {
        return [...currentItems, {productId, quantity: 1}]
    }
    return currentItems.map((item)=> {
        if (item.productId === productId){
            return {...item, quantity: item.quantity +1}
        }
        return item
    })
        })
    }
    return (
        <CartContext.Provider value={{items, addToCart}}>
            {children}
        </CartContext.Provider>
    )
}
