import { useState } from 'react'
import {Link} from 'react-router'
import Button from '@mui/material/Button'
import products from '../../data/products.json'
import Collapse from '@mui/material/Collapse'
import TextField from '@mui/material/TextField'
import ProductCard from '../../components/ProductCard'
import HomeMenu from '../../components/HomeMenu/HomeMenu'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { ProductGrid, HomePageContainer, CatalogLayout } from './HomePage.styles'


export default function HomePage(){
  const [search, setSearch] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const searchText =search.trim().toLowerCase()
  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchText))
  return (
    <HomePageContainer>
    <CatalogLayout>
      <aside>
        <HomeMenu />
      </aside>
      <div>
        <h1>PRODUCTS</h1>
   <TextField label="Search" value={search} onChange={(event)=> setSearch(event.target.value)} size="small" />
   <ProductGrid>
   {filteredProducts.map((product) => (
     <ProductCard key={product.id} 
     id= {product.id}
     name={product.name}
     price={product.price}
     imageUrl= {product.imageUrl}>
    </ProductCard>
  ))}
   </ProductGrid>
      </div>
     </CatalogLayout>
    </HomePageContainer>
  )
}