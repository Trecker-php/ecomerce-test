import { getProductsDB } from "@/app/api/requests"

type Product = {
    product_id: number;
    name: string;
    img: string;
    model: string;
    price: number;
    categ_id: number;
    discount: number;
    title: string;
    list_price: number;
};
const productsData: { data: Product[] } = await getProductsDB();

const categoryMap: Record<string, string> = {
    970: "TODOS",
    971: "ITP",
    14: "ACUARIO",
    972: "VINILICA",
    973: "MASTER"
};

const test = productsData.data
    .filter(p => p.discount > 0)  
    // .slice(0, 8)
    .map(p => ({
        id: p.product_id,
        ProductName: p.name,
        image: p.img,
        description: p.name,
        category: categoryMap[p.categ_id] || "DESCONOCIDO",
        brand: p.title,
        discount: p.discount,
        list_price: p.list_price,
        price: p.list_price - (p.list_price * (0.01 * p.discount))

    }));

export const DataOffers = test.map(producto => ({
    Id: producto.id,
    ProductName: producto.ProductName,
    image: "http://localhost:3000/" + producto.image[0],
    categoria: producto.category,
    brand: producto.brand,
    model: "pendiente",
    originalPrice: producto.list_price,
    discount: producto.discount,
    price: Number(producto.price.toFixed(2)),
    currency: "MXN",
    description: producto.description,
}));