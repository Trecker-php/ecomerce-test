'use client'

import { ProductosEnPromocionData } from '../ProductosEnPromocionData';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/navbar/Navbar';
import { useState } from 'react';
import Footer from '@/app/components/footer/Footer';

interface Product {
    title: string;
    sku: string;
    price_final: number;
    description: string;
    img: string[];
    stock: number;
    discount: number;
    price: number;
    unique_name: string;
    href: string;
    colors: string[];
    category: string;
}

interface ProductosEnPromocionData {
    title: string;
    sku: string;
    price_final: number;
    description: string;
    img: string[];
    stock: number;
    discount: number;
    price: number;
    unique_name: string;
    href: string;
    colors: string[]; // Add this line
}

// Modal Component
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, content }: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">{title}</h2>
                <div className="mb-4">{content}</div>
                <button onClick={onClose} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                    Cerrar
                </button>
            </div>
        </div>
    );
};

const showProduct = (sku: number) => {
    alert('Producto agregado a la bolsa de compra ' + sku);
}

const ProductosPage = () => {
    const { producto } = useParams();
    const product: Product | undefined = ProductosEnPromocionData.flatMap(category => category.products).find(p => p.unique_name === producto) as Product;
    const [selectedImage, setSelectedImage] = useState(product ? product.img[0] : '');

    // States to control the modals
    const [isStockModalOpen, setIsStockModalOpen] = useState(false);
    const [isColorsModalOpen, setIsColorsModalOpen] = useState(false);

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="text-2xl font-semibold mb-4">Producto no encontrado. <Link href={`/p/promociones/`}>Volver </Link></div>
            </>
        );
    }

    return (
        <div className='bg-[#fff]'>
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
                            <p className='text-sm text-gray-600'> Categoria: {product.category}</p>
                        </div>
                        <div className="mb-4">
                            <p className="font-semibold mb-2">SKU: {product.sku}</p>
                            <p className="font-semibold">Stock: {product.stock}</p>
                        </div>
                        <div className="space-y-4">
                            <button onClick={() => showProduct(Number(product.sku))} className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors">
                                Agregar a la bolsa de compra
                            </button>
                            <br />
                            <button onClick={() => setIsStockModalOpen(true)} className="bg-gray-200 text-black px-6 py-2 rounded-full hover:bg-gray-300 transition-colors">
                                Checar existencias por sucursal
                            </button>
                            <div className="flex space-x-4">
                                <button onClick={() => setIsColorsModalOpen(true)} className="bg-gray-200 text-black px-6 py-2 rounded-full hover:bg-gray-300 transition-colors">
                                    Ver colores
                                </button>
                                <Link href={`/p/promociones/`}>
                                    <p className="inline-block bg-blue-500 text-white px-6 py-2 rounded-full text-center">Volver</p>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Stock Modal */}
            <Modal
                isOpen={isStockModalOpen}
                onClose={() => setIsStockModalOpen(false)}
                title="Existencias"
                content={<p>Stock disponible: {product.stock}</p>}
            />

            {/* Colors Modal */}
            <Modal
                isOpen={isColorsModalOpen}
                onClose={() => setIsColorsModalOpen(false)}
                title="Colores disponibles"
                content={
                    // <ul>
                    //     {product.colors.map((color, index) => (
                    //         <li key={index}>{color}</li>
                    //     ))}
                    // </ul>
                    <p>
                        Hola
                    </p>
                }
            />

            <br /><br /><br />
            <Footer />
        </div>
    );
}


export default ProductosPage;