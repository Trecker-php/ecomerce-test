import { getProductsDB } from "@/app/api/requests"
import tendencia from "./jsontendencias.json"

type Product = {
    img: string;
    name: string;
    created_at: string;
};
const productsData: { data: Product[] } = await getProductsDB();

const NewerProducts = productsData.data.filter(Product => Product.created_at > "2021-05-26T23:33:01.000Z")
    .slice(0, 3)
    .map(p => ({
        img: p.img,
        description: p.name,
    }));

const trend = tendencia.data.filter((product) => product.ultimas_ventas > 1)
    .slice(0, 3)
    .sort((a, b) => b.ultimas_ventas - a.ultimas_ventas)
    .map((product) => ({
        img: product.img,
        description: product.name,
    }));

const cat = tendencia.data.filter((product) => product.categ_id == 2)
    .slice(0, 3)
    .map((product) => ({
        img: product.img,
        description: product.name,
    }));

export const CATALOGO = [
    {
        title: "Novedades",
        items: NewerProducts, href: "/novedades"
    },
    {
        title: "Tendencia",
        items: trend, href: "/tendencia"
    },
    {
        title: "Hogar",
        items: cat, href: "/hogar"
    }
]