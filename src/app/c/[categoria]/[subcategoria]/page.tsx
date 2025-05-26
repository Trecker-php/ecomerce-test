'use client'

import { ProductosData } from './ProductosData';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../components/footer/Footer';

import { getProductById, getProductsDB, createSaleOrderWeb, createSaleOrderLineWeb } from '@/app/api/requests';
import { useState, useEffect, useMemo } from 'react';

// --------------------------------------------------------------------------------------------------------------------------- //
import { getCookie } from 'cookies-next';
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
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
    sku?: number;
}
// --------------------------------------------------------------------------------------------------------------------------- //

const SubcategoriaPage = () => {
    // --------------------------------------------------------------------------------------------------------------------------- //
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const { sku, categoria, subcategoria } = useParams();
    const decodedSku = (typeof sku === 'string' ? sku : '').split(':')[0].split('-').pop();
    const skuNumber = decodedSku ? decodedSku.match(/^\d+/)?.[0] || '' : '';
    const [isCartModalNoLoginOpen, setIsCartModalNoLoginOpen] = useState(false);
    const [price_product, setPriceProduct] = useState(0);
    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const [product_odoo_id, setProductOdooId] = useState('');
    const showProduct = (sku: string) => {
        setIsCartModalOpen(true);
    }
    console.log(skuNumber, categoria, subcategoria);
    useEffect(() => {
        const fetchProduct = async () => {
            getProductsDB().then((data) => { console.log(data); });
            const fetchedProduct = await getProductById(Number(skuNumber));
            console.log(fetchedProduct.data);
            setProduct(fetchedProduct.data);
            if (fetchedProduct.data) {
                // setSelectedImage(fetchedProduct.data.img[0]);
                setProductOdooId(fetchedProduct.data.odoo_product_id);
                setPriceProduct(fetchedProduct.data.list_price);
            }
        };
        fetchProduct();
    }, [decodedSku]);
    const addCart = () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            createSaleOrderWeb(token).then((response) => {
                console.log('createSaleOrderWeb', response);
                createSaleOrderLineWeb(Number(product_odoo_id), product.name, price_product, token).then((response) => {
                    console.log('createSaleOrderLineWeb', response);
                    showProduct(product_odoo_id);
                });
            });
        } else {
            setIsCartModalNoLoginOpen(true);
        }
    }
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
    // --------------------------------------------------------------------------------------------------------------------------- //

    const itemsPorPagina = 21;
    const [orden, setOrden] = useState("alpha");
    // const { subcategoria, categoria } = useParams();
    const [paginaActual, setPaginaActual] = useState(1);
    const subcategoriaData = ProductosData.find(c => c.href === `/c/${categoria}/${subcategoria}`);
    const totalPaginas = Math.ceil((subcategoriaData?.products.length || 0) / itemsPorPagina);
    const productosOrdenados = useMemo(() => {
        const productos = [...(subcategoriaData?.products || [])];
        return productos.sort((a, b) => {
            switch (orden) {
                case "alpha": return a.name.localeCompare(b.name);
                case "desc": return b.list_price - a.list_price;
                case "asc": return a.list_price - b.list_price;
                default: return 0;
            }
        });
    }, [orden, subcategoriaData]);
    const productosPaginados = useMemo(() => {
        const inicio = (paginaActual - 1) * itemsPorPagina;
        return productosOrdenados.slice(inicio, inicio + itemsPorPagina);
    }, [productosOrdenados, paginaActual]);

    // useEffect(() => {
    //         getProductsDB().then((data) => { console.log(data); });
    // }, []);
    return (
        <div className='bg-[#fff]'>
            <Navbar />
            {/* <p>{subcategoria}</p> */}
            {/* <p>{categoria}</p> */}
            <div className="container mx-auto px-4">
                {subcategoriaData ? (
                    <>
                        <h1 className="text-2xl font-bold my-4">{subcategoriaData.category} ({subcategoriaData.products.length})</h1>
                        <div className="flex justify-between items-center mb-4">
                            <select className="bg-gray-200 px-4 py-2 rounded" value={orden} onChange={(e) => { setOrden(e.target.value); setPaginaActual(1); }}>
                                <option value="alpha">Alfabéticamente</option>
                                <option value="desc">Del mayor al menor</option>
                                <option value="asc">Del menor al mayor</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {productosPaginados.map((product: any) => (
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
                                            {/* <button className="mt-2 m-2 inline-block bg-green-500 text-white px-4 py-2 rounded">Agregar al carrito</button> */}
                                            <button onClick={addCart} className="mt-2 m-2 inline-block bg-green-500 text-white px-4 py-2 rounded">
                                                Agregar al carrito
                                            </button>
                                            {/* // -------------------------------------------------------------------------------- // */}
                                            <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                                <p className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded">Ver detalles</p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Paginación */}
                        <div className="flex justify-center mt-6 space-x-2">
                            {Array.from({ length: totalPaginas }, (_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => setPaginaActual(i + 1)}
                                    className={`px-3 py-1 rounded ${paginaActual === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className='bg-[#fff] min-h-screen flex flex-col'>
                        <div className="flex-grow flex flex-col justify-center items-center">
                            <div className="text-4xl font-semibold mb-4">Categoría {subcategoria} no encontrada.</div>
                            <Link href={`/c/${categoria}/`}>
                                <p className="text-2xl text-blue-500 hover:underline">Volver</p>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
            {/* // -------------------------------------------------------------------------------- // */}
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
            {/* // -------------------------------------------------------------------------------- // */}
            <br /><br /><br />
            <Footer />
        </div>
    );
};

export default SubcategoriaPage;
