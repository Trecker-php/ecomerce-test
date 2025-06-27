'use client'

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/app/components/navbar/Navbar';
import Link from 'next/link';
import Footer from '@/app/components/footer/Footer';
import { getProductById, getWarehouse, createSaleOrderWeb, createSaleOrderLineWeb } from '@/app/api/requests';
import { getCookie } from 'cookies-next';

interface Product {
    product_id: number;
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

// Modal Component
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
    sku?: number;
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

const ModalCart = ({ isOpen, onClose, title }: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">{title}</h2>
                <div className="mb-4">
                    <p>Producto agregado a la bolsa de compra</p>
                </div>
                <button onClick={onClose} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                    Cerrar
                </button>
            </div>
        </div>
    );
}

const ModalCartNoLogin = ({ isOpen, onClose, title }: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">{title}</h2>
                <div className="mb-4">
                    <p> Se requiere inicar sesión. <a href='/i' className='text-blue-700'> Haga click aqui </a></p>
                </div>
                <button onClick={onClose} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                    Cerrar
                </button>
            </div>
        </div>
    );
}

const ModalWarehouse = ({ isOpen, onClose, title, sku }: ModalProps) => {
    const [warehouseData, setWarehouseData] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWarehouseData = async () => {
            const token = getCookie('user');
            if (typeof token === 'string' && sku) {
                setLoading(true);
                setError(null);
                try {
                    const response = await getWarehouse(token, sku);
                    if (response?.data) {
                        setWarehouseData(response.data);
                    } else {
                        setWarehouseData([]);
                    }
                } catch (error) {
                    console.error('Error fetching warehouse data:', error);
                    setError('Error al obtener datos');
                } finally {
                    setLoading(false);
                }
            } else {
                // Si no hay token, mostramos un mensaje indicando que debe iniciar sesión
                setError('Favor de loguearse para ver las existencias.');
            }
        };

        if (isOpen) fetchWarehouseData();
    }, [isOpen, sku]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-4">{title}</h2>
                <div className="mb-4">
                    {loading && <p>Cargando...</p>}
                    {error && (
                        <div className="text-red-500">
                            {error.includes('loguearse') ? (
                                <p>
                                    {error}{' '}
                                    <Link href="/i" className="text-blue-500 underline hover:text-blue-700">
                                        Inicia sesión aquí
                                    </Link>
                                </p>
                            ) : (
                                <p>{error}</p>
                            )}
                        </div>
                    )}
                    {!loading && !error && warehouseData.length > 0 ? (
                        <div className="max-h-64 overflow-y-auto">
                            <div className="grid grid-cols-1 gap-4">
                                {warehouseData.map((item, index) => {
                                    return (
                                        <div
                                            key={index}
                                            className="bg-[#1581f4] p-4 cursor-pointer rounded-md shadow flex justify-between items-center"
                                            onClick={() => alert('Clicked on item ' + item.name)}
                                        >
                                            <span className="font-medium text-white">{item.name}</span>
                                            <span className="text-white font-semibold">{item.quantity} unidades</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        !loading && <p>No se encontraron datos</p>
                    )}
                </div>

                <button
                    onClick={onClose}
                    className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors"
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
};

const ProductPage = () => {
    const { sku, categoria, subcategoria } = useParams();
    const decodedSku = (typeof sku === 'string' ? sku : '')
        .split(':')[0]         // Obtiene solo la parte antes de ":"
        .split('-').pop();      // Toma la última parte después de "-"

    const skuNumber = decodedSku ? decodedSku.match(/^\d+/)?.[0] || '' : '';

    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [selectedImage, setSelectedImage] = useState('');
    const [product_odoo_id, setProductOdooId] = useState('');
    const [price_product, setPriceProduct] = useState(0);
    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const [isCartModalNoLoginOpen, setIsCartModalNoLoginOpen] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            const fetchedProduct = await getProductById(Number(skuNumber));
            setProduct(fetchedProduct.data);
            if (fetchedProduct.data) {
                // setSelectedImage(fetchedProduct.data.img[0]);
                setProductOdooId(fetchedProduct.data.odoo_product_id);
                setPriceProduct(fetchedProduct.data.list_price);
            }
        };
        fetchProduct();
    }, [decodedSku]);


    // States to control the modals
    const [isStockModalOpen, setIsStockModalOpen] = useState(false);
    const [isColorsModalOpen, setIsColorsModalOpen] = useState(false);

    const showProduct = (sku: string) => {
        setIsCartModalOpen(true);
    }

    if (!product) {
        return (
            <div className='bg-[#fff] min-h-screen flex flex-col'>
                <Navbar />
                <div className="flex-grow flex flex-col justify-center items-center">
                    <div className="text-4xl font-semibold mb-4">Producto no encontrado.</div>
                    <Link href={`/c/${categoria}/${subcategoria}/`}>
                        <p className="text-2xl text-blue-500 hover:underline">Volver</p>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const addCart = () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            createSaleOrderWeb(token).then((response) => {
                createSaleOrderLineWeb(Number(product_odoo_id), product.name, price_product, token, 0).then((response) => {
                    showProduct(product_odoo_id);
                });
            });
        } else {
            // setIsCartModalNoLoginOpen(true);
            const addProductToLocalStorage = async () => {
                const id = Number(product?.product_id || 0);
                if (!id) return console.error("ID inválido:", product);

                const prodRes = await getProductById(id);
                const prod = prodRes?.data || {};
                const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
                const index = lista.findIndex(item => item.product_id === id);
                if (index >= 0) {
                    lista[index].quantity = (lista[index].quantity || 1) + 1;
                } else {
                    lista.push({
                        product_id: prod.product_id ?? id,
                        name: prod.name ?? "",
                        default_code: prod.default_code ?? "",
                        barcode: prod.barcode ?? "",
                        list_price: prod.list_price ?? 0,
                        odoo_product_id: prod.odoo_product_id ?? "",
                        img: prod.img ?? [],
                        description: prod.description ?? "",
                        discount: prod.discount ?? 0,
                        title: prod.title ?? "",
                        quantity: 1,
                    });
                }
                localStorage.setItem("listDic", JSON.stringify(lista));
                setIsCartModalOpen(true);
            };
            addProductToLocalStorage();
        }


    }

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2 mb-4 md:mb-0">
                        <div className="flex">
                            <div className="w-1/6 flex flex-col space-y-2 mr-4">
                                {product.img && product.img.map((image, index) => (
                                    <img
                                        key={index}
                                        src="/assets/prueba-prod.jpeg"
                                        alt={`${product.title} - Vista ${index + 1}`}
                                        className={`w-16 h-16 object-cover cursor-pointer border-2 ${selectedImage === image ? 'border-gray-500' : 'border-transparent'
                                            }`}
                                        onClick={() => setSelectedImage(image)}
                                    />
                                ))}
                            </div>
                            <div className="w-4/6">
                                <img
                                    src="/assets/prueba-prod.jpeg"
                                    alt={product.name}
                                    className="w-full h-auto object-cover"
                                />

                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2 md:pl-8">
                        <h2 className="text-3xl text-gray-800">{product.name}</h2>
                        <p className="text-4xl mt-2 font-black drop-shadow-sm"> ${product.list_price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} </p>
                        {product.discount > 0 && (
                            <p className="text-sm text-red-600 mb-4">
                                Descuento: {product.discount}% - Antes: ${(product.list_price * ((product.discount * 100) * product.list_price)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </p>
                        )}
                        <div className="mb-4">
                            <p className='text-sm text-gray-600'>Categoria: {subcategoria}</p>
                        </div>
                        <div className="mb-4">
                            <p className="font-semibold mb-2">Barcode: {product.barcode}</p>
                        </div>
                        <div className="space-y-4">
                            <button onClick={addCart} className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors">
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
                                <Link href={`/c/${categoria}/${subcategoria}/`}>
                                    <p className="inline-block bg-blue-500 text-white px-6 py-2 rounded-full text-center">Volver</p>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stock Modal */}
            <ModalWarehouse
                isOpen={isStockModalOpen}
                onClose={() => setIsStockModalOpen(false)}
                title="Existencias"
                content={<p>Stock disponible: </p>}
                sku={Number(product_odoo_id)}
            />

            <ModalCart
                isOpen={isCartModalOpen}
                onClose={() => setIsCartModalOpen(false)}
                title="Bolsa de compra"
                content={<p>Producto agregado a la bolsa de compra</p>}
                sku={Number(product_odoo_id)}
            />

            <ModalCartNoLogin
                isOpen={isCartModalNoLoginOpen}
                onClose={() => setIsCartModalNoLoginOpen(false)}
                title="Bolsa de compra"
                content={<p>Se requiere estar logueado para agregar al carrito</p>}
            />

            {/* Colors Modal */}
            <Modal
                isOpen={isColorsModalOpen}
                onClose={() => setIsColorsModalOpen(false)}
                title="Colores disponibles"
                content={
                    <p>
                        Hola
                    </p>
                }
            />
            <br /><br /><br />
            <Footer />
        </div>
    );
};

export default ProductPage;
