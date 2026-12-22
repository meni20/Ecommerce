export interface Product {
    id: number
    name: string
    price: number
    imageUrl: string
    description: string
    sellerName: string
    category: {
        name: string
    }
    additionalInfo: {
        size: string
        color: string
    }
}










