import { Button } from '@mui/material'
import styled from 'styled-components'

export const ProductDetails = styled.section`
display: grid;
grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
gap: 24px;
padding: 54px;
align-items: center;
justify-items: center;
place-item: center;
 
>img {
width: 80%;

display: block;
align-self: center;
justify-self: center;

}
@media (max-width: 700px) {
  grid-template-columns: 1fr;
}
`
export const AddToCartButton = styled(Button)`
color: black;
background-color: gray;
border-radius: 8px;
padding: 10px 20px;
text-transform: none;
`
export const ProductInfo = styled.div`
border: 1px solid #ccc;
padding: 16px;
`