'use client'

import { ProductosData } from './ProductosData';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../components/footer/Footer';

import { getProductsDB } from '@/app/api/requests';
import { useEffect } from 'react';

const SubcategoriaPage = () => {
    const { subcategoria, categoria } = useParams();
    const subcategoriaData = ProductosData.find(c => c.href === `/c/${categoria}/${subcategoria}`);

    console.log(subcategoriaData?.href);

    useEffect(() => {
        getProductsDB().then((data) => {
            console.log(data);
        });
    }, []);

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className="container mx-auto px-4">
                {subcategoriaData ? (
                    <>
                        <h1 className="text-2xl font-bold my-4">{subcategoriaData?.category} ({subcategoriaData?.products.length})</h1>
                        <div className="flex justify-between items-center mb-4">
                            <select className="bg-gray-200 px-4 py-2 rounded">
                                <option> Alfabeticamente </option>
                                <option> Del mayor al menor </option>
                                <option> Del menor al mayor </option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {subcategoriaData?.products.map((product: any) => (
                                <div key={product.product_id} className="border rounded-lg overflow-hidden">
                                    <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                        <img src="/assets/prueba-prod.jpeg" alt={product.title} className="w-auto h-auto object-center" />
                                    </Link>
                                    <div className="p-4">
                                        <h2 className="font-bold">{product.name} </h2>
                                        <p className="text-sm text-gray-600">{product.description}</p>
                                        <p className="mt-2 font-bold">${product.list_price}</p>
                                        {product.discount > 0 && (
                                            <p className="text-sm text-red-600">
                                                Descuento: {product.discount}% - Antes: ${product.price.toFixed(2)}
                                            </p>
                                        )}
                                        <div className=''>
                                            <button className="mt-2 m-2 inline-block bg-green-500 text-white px-4 py-2 rounded">
                                                Agregar al carrito
                                            </button>
                                            <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                                <p className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded">Ver detalles</p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className='bg-[#fff] min-h-screen flex flex-col'>
                        <div className="flex-grow flex flex-col justify-center items-center">
                            <div className="text-4xl font-semibold mb-4">Categoria {subcategoria} no encontrada.</div>
                            <Link href={`/c/${categoria}/`}>
                                <p className="text-2xl text-blue-500 hover:underline">Volver</p>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
            <br /><br /><br />
            <Footer />
        </div>
    );
};

export default SubcategoriaPage;