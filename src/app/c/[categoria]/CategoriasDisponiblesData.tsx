import { Category, getCategoriesDB, getProductsDB } from "@/app/api/requests"
import { getProductsFromCategory } from "@/app/utils/requests";
import { useFilter } from "./FilterContext";
//hora de darle forma real a esto 

type Product = {
    img: string;
    name: string;
    categ_id: string;
    description: string;
    
};
{/*const {selectedCategory} = useFilter();
let cat=0;
if(selectedCategory === "TODOS"){
cat = 1;
}   
else if(selectedCategory === "ITP"){
cat = 2; 
}
else if(selectedCategory === "ACUARIO"){
cat = 3;
}
else if(selectedCategory === "VINILICA"){
cat = 4;
}else if(selectedCategory === "MASTER"){
cat = 5;}*/}




const PRODUCTOS_ITERADOS = await getProductsFromCategory(5)

console.log("PRUEBACATTT", PRODUCTOS_ITERADOS)

const catData: { data: Category[] } = await getCategoriesDB()
const TODOS = catData.data.map((categoria) => {
    const PRODUCTOS_FINAL = PRODUCTOS_ITERADOS

    .filter((product) => product.categ_id === categoria.categ_id)
    .map((p) => ({
        description: p.name,
        img: p.img,
        }));
    return {
        category: categoria.name,
        href: `/c/pinturas/${categoria.name.toLowerCase()}`,
        products: PRODUCTOS_FINAL,
    }
})

export const CategoriasDisponiblesData = [
    {
        title: 'Pinturas',
        href: '/c/pinturas',
        subcategories: TODOS,
    },
    {
        title: 'Herramientas',
        href: '/c/herramientas',
        subcategories: [
            {
                category: 'Manuales',
                href: '/c/herramientas/manuales',
                products: [
                    {
                        description: 'Herramientas manuales',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramientas manuales 2',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramientas manuales 3',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
            {
                category: 'Eléctricas',
                href: '/c/herramientas/electricas',
                products: [
                    {
                        description: 'Herramienta eléctrica',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramienta eléctrica 2',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramienta eléctrica 3',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
            {
                category: 'Neumáticas',
                href: '/c/herramientas/neumaticas',
                products: [
                    {
                        description: 'Herramienta neumática',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramienta neumática 2',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Herramienta neumática 3',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
        ]
    },
    {
        title: 'Accesorios',
        href: '/c/accesorios',
        subcategories: [
            {
                category: 'Scotch',
                href: '/c/accesorios/scoth',
                products: [
                    {
                        description: 'Accesorios para pintura',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Accesorios para pintura 2',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
            {
                category: 'prit',
                href: '/c/accesorios/prit',
                products: [
                    {
                        description: 'Accesorios para herramientas',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Accesorios para herramientas 2',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
            {
                category: '3M',
                href: '/c/accesorios/3M',
                products: [
                    {
                        description: 'Accesorios para automotrices',
                        img: 'https://via.placeholder.com/150',
                    },
                    {
                        description: 'Accesorios para automotrices 2',
                        img: 'https://via.placeholder.com/150',
                    }
                ]
            },
        ]
    }
];
