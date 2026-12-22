import { Link } from 'react-router'
import styled from 'styled-components'
import Badge from '@mui/material/Badge'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 1200px;
  min-height: 68px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 40px);
`

const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #211a16;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 700;
`

const CartLink = styled(Link)`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: #211a16;
  background: #f5eee8;

  &:hover {
    background: #eaddd1;
  }
`

const Header = styled.header`
  background: #fff;
  border-bottom: 1px solid #ebe3dd;
`

export default function Navbar() {
  const cartCount = 0

  return (
    <Header>
      <Navigation aria-label="Main navigation">
        <BrandLink to="/">
          <StorefrontOutlinedIcon />
          Home
        </BrandLink>

        <CartLink to="/cart" aria-label={`Cart, ${cartCount} items`}>
          <Badge badgeContent={cartCount} color="error" showZero>
            <ShoppingBagOutlinedIcon />
          </Badge>
        </CartLink>
      </Navigation>
    </Header>
  )
}