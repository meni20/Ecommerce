import { Link } from 'react-router'
import styled from 'styled-components'
import { Card, CardActionArea, CardContent, CardMedia } from '@mui/material'

type ProductCardProps = {
    id: number;
    name: string;
    price: number;
}
const StyledCard = styled(Card)`
  
  border-radius: 4px;
`
export default function ProductCard({ id, name, price, imageUrl }: ProductCardProps & { imageUrl: string }){
    return (
        <StyledCard variant= "outlined">
            <CardActionArea
            component={Link}
            to={`/product/${id}`}
            >
            <CardMedia component="img" image={imageUrl} alt={name} sx={{width: '100%', aspectRatio: '1 / 1', objectFit: 'cover'}} />

            <CardContent>
                <h2>{name}</h2>
                <p>${price.toFixed(2)}</p>
                
            </CardContent>
            </CardActionArea>
        </StyledCard>
    )
}
