import { Button } from "@mui/material";
import { ButtonsRow } from './TypeFilters.styles'

const filterNames = [
  'New', 'Shirts', 'Polo Shirts', 'Shorts',
  'Best Sellers', 'T-Shirts', 'Jeans', 'Jackets',
]
export default function TypeFilters() {
    return(
        <div>
            {filterNames.map((name)=> (
                <Button key={name} variant="outlined">
            <ButtonsRow>
                    {name}

            </ButtonsRow>
                    </Button>
                
            ))}
        </div>
    )

    
}