import styled from 'styled-components'


export const ProductDetails = styled.section`
display: grid;
grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
gap: 24px;
align-items: start;
 
>img {
width: 100%;
height: auto;
display: block;
justify-self: center;
}
@media (max-width: 700px) {
  grid-template-columns: 1fr;
}
`
export const ProductInfo = styled.div`
border: 1px solid #ccc;
padding: 16px;
`