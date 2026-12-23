import { CartInfo } from './CartPage.styles'    
import { useCart } from '../../context/CartContext'

export default function CartPage(){
  const { items } = useCart()
  return (
    <>
  <h1>Shopping Cart</h1>
  <ul>
    {items.map((item) => {
      return (
    <CartInfo key={item.productId}>
        Product {item.productId} - Quantity: {item.quantity}
    </CartInfo>
      )
    })}
  </ul>
    </>
  )
}