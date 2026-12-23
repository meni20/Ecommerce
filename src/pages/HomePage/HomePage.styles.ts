import styled from 'styled-components'

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 20px;
`
export const HomePageContainer = styled.section`
padding: 20px;
min-height: calc(100dvh - 69px);
`
export const CatalogLayout = styled.div`
display: grid;
grid-template-columns: 25% minmax(0, 1fr);
  gap: 24px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;}
`
export const TypeFilter = styled.ul`
margin-left: auto;
 
`