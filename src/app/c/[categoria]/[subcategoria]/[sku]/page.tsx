'use client'

import { useParams } from 'next/navigation';
import { useState } from 'react';
import { ProductosData } from '../ProductosData';
import Navbar from '@/app/components/navbar/Navbar';
import Link from 'next/link';

const ProductPage = () => {
    const { sku, categoria, subcategoria } = useParams();
    const product = ProductosData.flatMap(category => category.products).find(p => p.sku === sku);
    const [selectedImage, setSelectedImage] = useState(product ? product.img[0] : '');

    const showProduct = (sku: number) => {
        alert('Producto agregado a la bolsa de compra ' + sku);
    }

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="text-2xl font-semibold mb-4">Producto no encontrado. <Link href={`/c/${categoria}/${subcategoria}/`}>Volver </Link></div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2 mb-4 md:mb-0">
                        <div className="flex">
                            <div className="w-1/6 flex flex-col space-y-2 mr-4">
                                {product.img.map((image, index) => (
                                    <img
                                        key={index}
                                        src={image}
                                        alt={`${product.title} - Vista ${index + 1}`}
                                        className={`w-16 h-16 object-cover cursor-pointer border-2 ${selectedImage === image ? 'border-gray-500' : 'border-transparent'
                                            }`}
                                        onClick={() => setSelectedImage(image)}
                                    />
                                ))}
                            </div>
                            <div className="w-5/6">
                                <img
                                    src={selectedImage}
                                    alt={product.title}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2 md:pl-8">
                        <p className="text-xl mb-4">{product.description}</p>
                        <p className="text-2xl font-bold mb-2">${product.price_final.toFixed(2)}</p>
                        {product.discount > 0 && (
                            <p className="text-sm text-red-600 mb-4">
                                Descuento: {product.discount}% - Antes: ${product.price.toFixed(2)}
                            </p>
                        )}
                        <div className="mb-4">
                            <p className='text-sm text-gray-600'> Categoria: {subcategoria}</p>
                        </div>
                        <div className="mb-4">
                            <p className="font-semibold mb-2">SKU: {product.sku}</p>
                            <p className="font-semibold">Stock: {product.stock}</p>
                        </div>
                        <button onClick={() => showProduct(Number(product.sku))} className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors mb-4">
                            Agregar a la bolsa de compra
                        </button>
                         <br />
                        <Link href={`/c/${categoria}/${subcategoria}/`}>
                            <p className="inline-block bg-blue-500 text-white px-6 py-2 rounded-full ">Volver</p>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductPage;
