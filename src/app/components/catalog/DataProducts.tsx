import { getProductsDB } from "@/app/api/requests"
import tendencia from "./jsontendencias.json"

type Product = {
    img: string;
    name: string;
    created_at: string;
};
const productsData: {data:Product[]} =await getProductsDB();



//descomentar cuando exista una forma de ver las tendencias en la bd
/*
type Tendencia = {
    img: string;
    name: string;
    ultimas_ventas: number;
};
const tendencia: {data:Tendencia[]} = await getProductsDB();

*/

const NewerProducts = productsData.data.filter(Product => Product.created_at > "2021-05-26T23:33:01.000Z")//created at tambien funcionaria
.slice(0, 4)
.map(p => ({
    img: p.img,
    description: p.name,
    //precio: product.list_price,
   //fecha_publicacion: product.fecha_publicacion
}));






const trend = tendencia.data.filter((product) => product.ultimas_ventas >  1)//created at tambien funcionaria
.slice(0, 4)
.sort((a, b) => b.ultimas_ventas - a.ultimas_ventas) // Ordenar por ultimas_ventas de mayor a menor 
.map((product) => ({
    img: product.img,
    description: product.name,
    //precio: product.list_price,
  //  fecha_publicacion: product.fecha_publicacion
}));

const cat = tendencia.data.filter((product) => product.categ_id == 2)//created at tambien funcionaria
.slice(0, 4)
.map((product) => ({    
    img: product.img,
    description: product.name,
  
}));
console.log("productos nuevos",NewerProducts);

export const CATALOGO = [
     
    {
    title: "Novedades",
    items: NewerProducts,href: "/novedades"
    },
   
    {
    title: "Tendencia",
    items: trend, href: "/tendencia"
    },
    {
    title: "Hogar",
    items: cat, href: "/hogar"
    }
  
   








    /*
    {
        title: "Novedades",
        items: [
            {
                img: "../../assets/aerosol-acuario.png",
                description: "Acuario1",
            },
            {
                img: "../../assets/aerosol-acuario.webp",
                description: "Acuario2",
            },
            {
                img: "../../assets/bote3.webp",
                description: "Acuario3",
            },
            {
                img: "../../assets/bote-casas.jpg",
                description: "Acuario4",
            }
        ],
        href: "/novedades"
    },
    {
        title: "Tendencia",
        items: [
            {
                img: "../../assets/bote-casas.jpg",
                description: "Acuario5",
            },
            {
                img: "../../assets/bote2.png",
                description: "Acuario6",
            },
            {
                img: "../../assets/bote3.webp",
                description: "Acuario7",
            },
            {
                img: "../../assets/bote.webp",
                description: "Acuario8",
            }
        ],
        href: "/tendencia"
    },
    {
        title: "Hogar",
        items: [
            {
                img: "../../assets/aerosol-acuario.png",
                description: "Acuario9",
            },
            {
                img: "../../assets/aerosol-acuario.webp",
                description: "Acuario10",
            },
            {
                img: "../../assets/acuario-300.webp",
                description: "Acuario11",
            },
            {
                img: "../../assets/aaa.webp",
                description: "Acuario12",
            }
        ],
        href: "/hogar"
    },*/
]