import HomePage from './pages/HomePage/HomePage'
import CartPage from './pages/CartPage/CartPage'
import ProductPage from './pages/ProductPage/ProductPage'
import ShopLayout from './layouts/ShopLayout'
import NotFoundPage from './pages/NotFoundPage'
import { BrowserRouter, Route, Routes, useParams } from 'react-router'


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ShopLayout />}>
          <Route index element={<HomePage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="product/:id/" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>

  )
}