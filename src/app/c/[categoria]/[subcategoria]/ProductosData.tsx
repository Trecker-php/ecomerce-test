import { getProductsDB } from "@/app/api/requests"
import { getCategoriesDB } from "@/app/api/requests";
import { Products } from "@/app/api/requests";
import { Category } from "@/app/api/requests";
import { encontrarCategoria } from "@/app/utils/requests";
const productsData: {data:Products[]} =await getProductsDB();
const catData: { data: Category[] } = await getCategoriesDB();

const catNombre = encontrarCategoria(productsData.data, catData.data);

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

// export const ProductosData = [
//     {
//         category: 'Industrial',
//         href: '/c/pinturas/industriales',
//         products:  'a'
//     }

    // [
    //     {
    //         title: 'Pintura Verde',
    //         sku: '123456',
    //         price_final: 100,
    //         description: 'Pinturas para uso industrial',
    //         img: ['https://via.placeholder.com/150', '/assets/bote.webp', 'https://via.placeholder.com/150'],
    //         stock: 10,
    //         discount: 20,
    //         price: 120,
    //         unique_name: 'verde',
    //         href: '/c/pinturas/industriales/pintura-industrial-verde'
    //     },
    //     {
    //         title: 'Pintura Azul',
    //         price_final: 300,
    //         sku: '123457',
    //         description: 'Pintura para uso industrial 2',
    //         img: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
    //         stock: 10,
    //         discount: 0,
    //         price: 300,
    //         unique_name: 'azul',
    //         href: '/c/pinturas/industriales/123457'
    //     },
    //     {
    //         title: 'Pintura Roja',
    //         price_final: 250,
    //         sku: '123458',
    //         description: 'Pintura para uso industrial 3',
    //         img: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
    //         stock: 10,
    //         discount: 0,
    //         price: 250,
    //         unique_name: 'roja',
    //         href: '/c/pinturas/industriales/123458'
    //     },
    //     {
    //         title: 'Pintura Morada',
    //         price_final: 250,
    //         sku: '123458',
    //         description: 'Pintura para uso industrial 3',
    //         img: ['https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150', 'https://via.placeholder.com/150'],
    //         stock: 10,
    //         discount: 0,
    //         price: 250,
    //         unique_name: 'morada',
    //         href: '/c/pinturas/industriales/123458'
    //     }
    // ]
    // {
    //     category: 'Decorativa',
    //     href: '/c/pinturas/decorativas',
    //     products: [
    //         {
    //             title: 'Pintura Amarilla',
    //             price_final: 100,
    //             sku: '123459',
    //             description: 'Pinturas para uso decorativo',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'amarilla',
    //             href: '/c/pinturas/decorativas/123459'
    //         },
    //         {
    //             title: 'Pintura Blanca',
    //             price_final: 200,
    //             sku: '123460',
    //             description: 'Pintura para uso decorativo 2',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'blanca',
    //             href: '/c/pinturas/decorativas/123460'
    //         },
    //         {
    //             title: 'Pintura Negra',
    //             price_final: 150,
    //             sku: '123461',
    //             description: 'Pintura para uso decorativo 3',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'negra',
    //             href: '/c/pinturas/decorativas/123461'
    //         },

    //         {
    //             title: 'Pintura Roja',
    //             price_final: 0,
    //             sku: '123458',
    //             description: 'Pintura para uso industrial 3',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 100,
    //             price: 250,
    //             unique_name: 'roja',
    //             href: '/c/pinturas/industriales/123458'
    //         }
    //     ]
    // },
    // {
    //     category: 'Automotriz',
    //     href: '/c/pinturas/automotrices',
    //     products: [
    //         {
    //             title: 'Pintura Naranja',
    //             price_final: 100,
    //             sku: '123462',
    //             description: 'Pinturas para uso automotriz',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'naranja',
    //             href: '/c/pinturas/automotrices/123462'
    //         },
    //         {
    //             title: 'Pintura Gris',
    //             price_final: 200,
    //             sku: '123463',
    //             description: 'Pintura para uso automotriz 2',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'gris',
    //             href: '/c/pinturas/automotrices/123463'
    //         },
    //         {
    //             title: 'Pinura Morada',
    //             price_final: 150,
    //             sku: '123464',
    //             description: 'Pintura para uso automotriz 3',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'morada',
    //             href: '/c/pinturas/automotrices/123464'
    //         }
    //     ]
    // },
    // {
    //     category: 'Manuales',
    //     href: '/c/herramientas/manuales',
    //     products: [
    //         {
    //             title: 'Martillo',
    //             price_final: 100,
    //             sku: '123465',
    //             description: 'Martillo de uso manual',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'martillo',
    //             href: '/c/herramientas/manuales/123465'
    //         },
    //         {
    //             title: 'Destornillador',
    //             price_final: 200,
    //             sku: '123466',
    //             description: 'Destornillador de uso manual',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'destornillador',
    //             href: '/c/herramientas/manuales/123466'
    //         },
    //         {
    //             title: 'Pinzas',
    //             price_final: 150,
    //             sku: '123467',
    //             description: 'Pinzas de uso manual',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'pinzas',
    //             href: '/c/herramientas/manuales/123467'
    //         }
    //     ]
    // },
    // {
    //     category: 'Electricas',
    //     href: '/c/herramientas/electricas',
    //     products: [
    //         {
    //             title: 'Taladro',
    //             price_final: 100,
    //             sku: '123468',
    //             description: 'Taladro de uso electrico',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'taladro',
    //             href: '/c/herramientas/electricas/123468'
    //         },
    //         {
    //             title: 'Sierra',
    //             price_final: 200,
    //             sku: '123469',
    //             description: 'Sierra de uso electrico',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'sierra',
    //             href: '/c/herramientas/electricas/123469'
    //         },
    //         {
    //             title: 'Pulidora',
    //             price_final: 150,
    //             sku: '123470',
    //             description: 'Pulidora de uso electrico',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'pulidora',
    //             href: '/c/herramientas/electricas/123470'
    //         }
    //     ]
    // },
    // {
    //     category: 'Pinturas',
    //     href: '/c/accesorios/pinturas',
    //     products: [
    //         {
    //             title: 'Brochas',
    //             price_final: 100,
    //             sku: '123471',
    //             description: 'Brochas para pintura',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'brochas',
    //             href: '/c/accesorios/pinturas/123471'
    //         },
    //         {
    //             title: 'Rodillos',
    //             price_final: 200,
    //             sku: '123472',
    //             description: 'Rodillos para pintura',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'rodillos',
    //             href: '/c/accesorios/pinturas/123472'
    //         },
    //         {
    //             title: 'Cubetas',
    //             price_final: 150,
    //             sku: '123473',
    //             description: 'Cubetas para pintura',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'cubetas',
    //             href: '/c/accesorios/pinturas/123473'
    //         }
    //     ]
    // },
    // {
    //     category: 'Herramientas',
    //     href: '/c/accesorios/herramientas',
    //     products: [
    //         {
    //             title: 'Cinta Metrica',
    //             price_final: 100,
    //             sku: '123474',
    //             description: 'Cinta metrica para herramientas',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 100,
    //             unique_name: 'cinta-metrica',
    //             href: '/c/accesorios/herramientas/123474'
    //         },
    //         {
    //             title: 'Nivel',
    //             price_final: 200,
    //             sku: '123475',
    //             description: 'Nivel para herramientas',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 200,
    //             unique_name: 'nivel',
    //             href: '/c/accesorios/herramientas/123475'
    //         },
    //         {
    //             title: 'Llave',
    //             price_final: 150,
    //             sku: '123476',
    //             description: 'Llave para herramientas',
    //             img: ['https://via.placeholder.com/150'],
    //             stock: 10,
    //             discount: 0,
    //             price: 150,
    //             unique_name: 'llave',
    //             href: '/c/accesorios/herramientas/123476'
    //         }
    //     ]
    // }, ]
