'use client'

import { useParams } from 'next/navigation';
import Navbar from "../../components/navbar/Navbar";
import Link from 'next/link';
import Footer from '@/app/components/footer/Footer';
import SideBar from './SideBar';
import { useFilter } from "./FilterContext";
import { Category, Products, getCategoriesDB, getProductsDB } from "@/app/api/requests"
import { getProductsFromCategory } from "@/app/utils/requests";
import { useEffect, useState } from 'react';


const Pinturas = () => {
    const { categoria } = useParams();
    const [categoriaData, setcategoriaData] = useState<any[]>([]);
    const { selectedCategory } = useFilter();

    let cat = 0;
    switch (selectedCategory){
        case "TODOS": cat = 970; break;
        case "ITP": cat = 971; break;
        case "ACUARIO": cat = 14; break;
        case "VINILICA": cat = 972; break;
        case "MASTER": cat = 973; break;
        default: cat = 970;
    }

    useEffect(() => {
        const fetchProducts = async () => {

            const productsData: { data: Products[] } = await getProductsDB()
            const PRODUCTOS_ITERADOS = await getProductsFromCategory(cat)
            const catData: { data: Category[] } = await getCategoriesDB()

            const TODOS = catData.data
                .filter(categoria => categoria.name.toUpperCase() !== 'TODOS')
                .map((categoria) => {
                    const PRODUCTOS_FINAL = PRODUCTOS_ITERADOS
                        .filter((product) => product.categ_id === categoria.odoo_category_id)
                        .map((p) => ({
                            name: p.name,
                            img: p.img,
                            price: p.list_price,
                            description: p.description
                        }));
                    return {
                        category: categoria.name,
                        href: `/c/pinturas/${categoria.name.toLowerCase()}`,
                        products: PRODUCTOS_FINAL,
                        title: 'Pinturas',
                    };
                });
            setcategoriaData(TODOS);
        }
        fetchProducts();
    }, [selectedCategory])

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className='flex'>
                <SideBar/>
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
                                                {subcategory.products.map((product: any, index: any) => (
                                                    <div key={index} className="text-center">
                                                        <div></div>
                                                        <Link href={subcategory.href} className="block mb-2">
                                                            <img src={product.img} alt={product.name} className="w-full h-auto mb-2" />
                                                            <p className="text-base">{product.name}</p>
                                                            <p className="text-base font-bold">{product.price}</p>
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
