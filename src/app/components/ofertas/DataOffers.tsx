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
const productsData: {data:Product[]} =await getProductsDB();
const test = productsData.data
.slice(0, 8)
.map(p => ({
    id: p.product_id,
    ProductName: p.name,
    image: p.img,
    description: p.name,
    category: p.categ_id,
    brand: p.title,
    discount: p.discount,
    list_price: p.list_price,
    price: p.list_price-(p.list_price * ( 0.01 * p.discount))

}));
console.log("DATA OFFERS",test);
console.log("img" , test[0].image);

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








    /*
    {
        ProductName: "Pintura azul 1",
        image: "../../assets/bote.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-azul-24932",
        originalPrice: 540.00,
        discount: 10,
        price: 486.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura oro 2",
        image: "../../assets/bote3.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-oro-24932",
        originalPrice: 600.00,
        discount: 10,
        price: 540.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura blanca 3",
        image: "../../assets/bote3.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-blanca-24932",
        originalPrice: 700.00,
        discount: 23,
        price: 539.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura azul 4",
        image: "../../assets/bote.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-azul-24932",
        originalPrice: 540.00,
        discount: 10,
        price: 486.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura blanca 5",
        image: "../../assets/bote.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-blanca-24932",
        originalPrice: 700.00,
        discount: 23,
        price: 539.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura azul 6",
        image: "../../assets/bote3.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-azul-24932",
        originalPrice: 540.00,
        discount: 10,
        price: 486.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },

    {
        ProductName: "Pintura blanca 7",
        image: "../../assets/bote-casas.jpg",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-blanca-24932",
        originalPrice: 700.00,
        discount: 23,
        price: 539.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    },
    {
        ProductName: "Pintura azul 8",
        image: "../../assets/bote.webp",
        brand: "Pinturas Acuario del Norte",
        model: "pintura-azul-24932",
        originalPrice: 540.00,
        discount: 10,
        price: 486.00,
        currency: "MXN",
        description: "Bote de 1lt de pintura"
    }
        */


