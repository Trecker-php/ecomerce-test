'use client'

import { useParams } from 'next/navigation';
import Navbar from "../../components/navbar/Navbar";
import Link from 'next/link';
import { CategoriasDisponiblesData } from './CategoriasDisponiblesData';
import Footer from '@/app/components/footer/Footer';
import SideBar from './SideBar';
import { useFilter } from "./FilterContext";
import { Category,Products ,getCategoriesDB, getProductsDB } from "@/app/api/requests"
import { getProductsFromCategory } from "@/app/utils/requests";
import { useEffect, useState } from 'react';


const Pinturas = () => {
    const { categoria } = useParams();
    const [categoriaData, setcategoriaData] = useState<any[]>([]);

const {selectedCategory} = useFilter();
let cat=0;
if(selectedCategory === "TODOS"){
cat = 5;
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
cat = 5;}


useEffect(() => {
const fetchProducts = async () => {

const productsData: {data:Products[]} =await getProductsDB()
const PRODUCTOS_ITERADOS = await getProductsFromCategory(cat)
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
    title: 'Pinturas',
}
})
   setcategoriaData(TODOS);

}
fetchProducts();
}
,[selectedCategory])





    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className='flex'>
                <SideBar></SideBar>
            <div className='container mx-auto px-4 py-8'>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-3 bg-gray-10 p-4">
                        {categoriaData ? (
                            <>
                                <h2 className="text-2xl font-bold mb-4">{categoriaData.title}</h2>
                                {categoriaData.map((subcategory) => (
                                    <div key={subcategory.category} className="mb-8">
                                        <h3 className="text-xl font-semibold mb-4">{subcategory.category}</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                            {subcategory.products.map((product, index) => (
                                                <div key={index} className="text-center">
                                                    <Link href={subcategory.href} className="block mb-2">
                                                      <img src={product.img} alt={product.description} className="w-full h-auto mb-2" />
                                                    <p className="text-sm">{product.description}</p>
                                                    </Link>
                                                  
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </>
                        ) : (
                            <h1 className="text-2xl font-semibold mb-4">No se encontró la categoría: {categoria}</h1>
                        )}
                    </div>
                </div>
            </div>
            </div>
           
            <Footer />
        </div>
    );
};

export default Pinturas;
