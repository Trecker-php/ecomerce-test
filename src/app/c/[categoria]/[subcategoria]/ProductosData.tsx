import { getProductsDB } from "@/app/api/requests"
import { Products } from "@/app/api/requests";
const productsData: {data:Products[]} =await getProductsDB();

export const ProductosData = [
    {
        category: 'Industrial',
        href: '/c/pinturas/industriales',
        products: productsData.data.filter((p: { categ_id: number }) => p.categ_id === 1)
    },
    {
        category: 'Hogar',
        href: '/c/pinturas/hogar',
        products: productsData.data.filter((p: { categ_id: number }) => p.categ_id === 2)
    },
    {
        category: 'automotrices',
        href: '/c/pinturas/automotrices',
        products: productsData.data.filter((p: { categ_id: number }) => p.categ_id === 3)
    },
    {
        category: 'madera',
        href: '/c/pinturas/madera',
        products: productsData.data.filter((p: { categ_id: number }) => p.categ_id === 4)
    },
    {
        category: 'metal',
        href: '/c/pinturas/metal',
        products: productsData.data.filter((p: { categ_id: number }) => p.categ_id === 5)
    }
]