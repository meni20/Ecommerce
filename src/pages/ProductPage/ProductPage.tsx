import NotFoundPage from '../NotFoundPage'
import {Link, useParams} from 'react-router'
import products from '../../data/products.json'
import { useCart } from '../../context/CartContext'
import type {Product} from './ProductPage.interface'
import { AddToCartButton, ProductDetails, ProductInfo } from './ProductPage.styles'

export default function ProductPage(){
    const { addToCart } = useCart()
    const {id} = useParams()
    const product: Product | undefined = products.find((item) => String(item.id) === id)
    if (!product) {
        return <NotFoundPage />
    }

    return (
        <ProductDetails dir="ltr">
<img src={product.imageUrl} alt={product.name} />
<ProductInfo>
<h2>{product.name}</h2>
<p>${product.price.toFixed(2)}</p>
<p>{product.category.name}</p>
<p>{product.additionalInfo.size}</p>
<p>{product.additionalInfo.color}</p>
<p>{product.description}</p>
<Link to="/">Back to products</Link>
<AddToCartButton onClick={() => addToCart(product.id)}>
    Add to Cart
</AddToCartButton>
    </ProductInfo>
        </ProductDetails>  
)    
}