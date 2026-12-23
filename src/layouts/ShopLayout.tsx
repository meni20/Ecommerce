import { Outlet } from 'react-router'
import Navbar from '../components/Navbar/Navbar'
import CssBaseline from '@mui/material/CssBaseline'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import CartProvider from '../context/CartProvider'

const ShopTheme = createTheme({
  palette: {
    background: {
      default: '#f5f5f5',
    },
  },
})

export default function ShopLayout() {
  return (
    <ThemeProvider theme={ShopTheme}>
      <CssBaseline />
      <CartProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      </CartProvider>
    </ThemeProvider>
  )
}