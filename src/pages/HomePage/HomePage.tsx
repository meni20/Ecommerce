import { useState } from 'react'
import products from '../../data/products.json'
import TextField from '@mui/material/TextField'
import ProductCard from '../../components/ProductCard'
import HomeMenu from '../../components/HomeMenu/HomeMenu'
import TypeFilters from '../../components/TypeFilters/TypeFilters'
import { ProductGrid, HomePageContainer, CatalogLayout, TypeFilter } from './HomePage.styles'


export default function HomePage(){
  const [search, setSearch] = useState('')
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
    

    <TypeFilter>
      <TypeFilters/>
    </TypeFilter>
    
    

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