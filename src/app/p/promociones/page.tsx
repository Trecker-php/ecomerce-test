'use client'

import { ProductosEnPromocionData } from './ProductosEnPromocionData';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../components/navbar/Navbar';
import Footer from '@/app/components/footer/Footer';

const PromocionesPage = () => {
    const { producto } = useParams();
    const subcategoriaData = ProductosEnPromocionData.find(c => c.href === `/p/promociones/`);

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className="container mx-auto px-4]">
                {subcategoriaData ? (
                    <>
                        <h1 className="text-2xl font-bold my-4">Ofertas ({subcategoriaData?.products.length})</h1>
                        <div className="flex justify-between items-center mb-4">
                            <select className="bg-gray-200 px-4 py-2 rounded">
                                <option> Alfabeticamente </option>
                                <option> Del mayor al menor </option>
                                <option> Del menor al mayor </option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {subcategoriaData?.products.map((product) => (
                                <div key={product.sku} className="border rounded-lg overflow-hidden">
                                    <Link href={`/p/promociones/${product.unique_name}`}>
                                        <img src={product.img[0]} alt={product.title} className="w-full h-48 object-cover" />
                                    </Link>
                                    <div className="p-4">
                                        <h2 className="font-bold">{product.title}</h2>
                                        <p className="text-sm text-gray-600">{product.description}</p>
                                        <p className='text-sm text-gray-600'> Categoria: {product.category}</p>
                                        <p className="mt-2 font-bold">${product.price_final.toFixed(2)}</p>
                                        {product.discount > 0 && (
                                            <p className="text-sm text-red-600">
                                                Descuento: {product.discount}% - Antes: ${product.price.toFixed(2)}
                                            </p>
                                        )}
                                        <Link href={`/p/promociones/${product.unique_name}`}>
                                            <p className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded">Ver detalles</p>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <h1 className="text-2xl font-semibold mb-4">No se encontró: {producto}</h1>
                )}
            </div>

            <br /><br /><br />
            <Footer />
        </div>
    );
};

export default PromocionesPage;