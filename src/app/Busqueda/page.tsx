'use client'

import Navbar from "../components/navbar/Navbar";
import Link from 'next/link';
import Footer from '@/app/components/footer/Footer';
import { useState, useEffect, useMemo } from 'react';
import { getProductById, getProductsDB, createSaleOrderWeb, createSaleOrderLineWeb, searchProducts } from '@/app/api/requests';
import { useParams } from 'next/navigation';

interface Product {
    name: string;
    default_code: string;
    barcode: string;
    list_price: number;
    odoo_product_id: string;
    img: string[];
    description: number;
    discount: number;
    title: number;
}
const ResultadosPage = () => {
    const { sku, categoria, subcategoria } = useParams();





    

    //PRUEBA PRUEBA PRUEBA
    const [product, setProducts] = useState([]);
    const [query, setQuery] = useState<string | null>(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const q = params.get('query');
        setQuery(q);

        if (q) {
            const fetchProducts = async () => {
                const productos = await searchProducts(q);
                setProducts(productos);
            };

            fetchProducts();
        }
    }, []);
 









    return (
       <div className="container mx-auto px-4">
              
                    <>
                        <h1>Resultados de busqueda para: {query}</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {product.map((product: any) => (
                                <div key={product.product_id} className="border rounded-lg overflow-hidden">
                                    <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                        <img src="/assets/prueba-prod.jpeg" alt={product.title} className="w-auto h-auto object-center" />
                                    </Link>
                                    <div className="p-4">
                                        <h2 className="font-bold">{product.name}</h2>
                                        <p className="text-sm text-gray-600">{product.description}</p>
                                        <p className="mt-2 font-bold">${product.list_price}</p>
                                        <div className=''>
                                            {/* // -------------------------------------------------------------------------------- // */}
                                         
                                            {/* // -------------------------------------------------------------------------------- // */}
                                            <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                                <p className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded">Ver detalles</p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                       
                    </>
                
            </div>
    );
};

    


export default ResultadosPage;
