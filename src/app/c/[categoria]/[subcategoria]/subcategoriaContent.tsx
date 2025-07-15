'use client'

import { createSaleOrderWeb, createSaleOrderLineWeb, getProductById, getProductsDB, getCategoriesDB } from '@/app/api/requests';
import { ProductosData } from './ProductosData';
import { useParams } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { getCookie } from 'cookies-next';
import Link from 'next/link';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../components/footer/Footer';
import AlertModal from '@/app/components/alert/AlertModal';

import SideBar from '../SideBar';
import { useFilter } from '../FilterContext';

interface Product {
    Id: number,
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
    categ_id: number;
    categoriaNombre?: string,
}
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
}
type Category = {
    id: number,
    category_name: string;
}
const catData: { data: Category[] } = await getCategoriesDB();

const SubcategoriaPage = () => {
    const itemsPorPagina = 21;
    const [orden, setOrden] = useState("alpha");
    const { categoria, subcategoria } = useParams();
    const [productname, setProductname] = useState("");
    const [paginaActual, setPaginaActual] = useState(1);
    const [isCartModalNoLoginOpen, setIsCartModalNoLoginOpen] = useState(false);
    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const subcategoriaData = ProductosData.find(c => c.href === `/c/${categoria}/${subcategoria}`);
    const totalPaginas = Math.ceil((subcategoriaData?.products.length || 0) / itemsPorPagina);

    const { selectedCategory, minPrice, maxPrice, unitMeasure } = useFilter();
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getProductsDB();
                const responsecrudo = response.data;
                const productosConCategoria = responsecrudo.map((product: any) => {
                    const categoria = catData.data.find(cat => cat.id === product.categ_id);
                    return {
                        ...product,
                        categoriaNombre: categoria ? categoria.category_name : "Desconocido",
                    };
                });
                setProducts(productosConCategoria);
            } catch (error) {
                console.error("Error obteniendo productos :", error);
            }
        };
        fetchProducts();
    }, [paginaActual])

    const getFilteredProducts = () => {
        let filteredProducts = products;
        if (selectedCategory) {
            filteredProducts = filteredProducts.filter((product) => product.categoriaNombre === selectedCategory);
        }
        return filteredProducts
    }

    const addCart = (product: Product) => {
        const token = getCookie('token');
        setProductname(product.name);
        if (typeof token === 'string') {
            createSaleOrderWeb(token).then((response) => {
                createSaleOrderLineWeb(Number(product.odoo_product_id), product.name, product.list_price, token, 0).then((response) => {
                    setIsCartModalOpen(true);
                });
            });
        } else {
            const addProductToLocalStorage = async () => {
                const id = Number(product?.product_id);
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

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className='flex'>

                <div className="container mx-auto px-4">
                    {subcategoriaData ? (
                        <>
                            <h1 className="text-2xl font-bold my-4">{subcategoriaData.category} ({subcategoriaData.products.length})</h1>
                            <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
                                <div className="flex flex-col">
                                    <label className="text-gray-600 text-sm mb-1" htmlFor="orden">Ordenar por</label>
                                    <select id="orden" className="bg-gray-200 px-4 py-2 rounded" value={orden} onChange={(e) => { setOrden(e.target.value); setPaginaActual(1); }} >
                                        <option value="alpha">Alfabéticamente</option>
                                        <option value="desc">Del mayor al menor</option>
                                        <option value="asc">Del menor al mayor</option>
                                    </select>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-gray-600">
                                        Página <strong>{paginaActual}</strong> de <strong>{totalPaginas}</strong>
                                    </span>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {productosPaginados.map((product: any) => (
                                    <div key={product.product_id} className="border rounded-lg overflow-hidden">
                                        <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                            <img src={product.img[0]} alt={product.title} className="w-full aspect-square object-cover" />
                                        </Link>
                                        {product.img.length > 1 && (
                                            <div className="flex overflow-x-auto gap-2 p-2">
                                                {product.img.slice(1).map((image: any, index: any) => (
                                                    <img key={index} src={image} alt={`${product.title} vista ${index + 2}`}
                                                        className="w-24 h-24 object-cover rounded cursor-pointer border-2 hover:border-blue-400 transition" />
                                                ))}
                                            </div>
                                        )}
                                        <div className="p-4">
                                            <h2 className="text-lg text-gray-800 h-12 overflow-hidden">{product.name}</h2>
                                            <p className="text-sm text-gray-600">{product.description}</p>
                                            <p className="text-2xl mt-1 font-bold"> ${parseFloat(product.list_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} </p>
                                            <div>
                                                <button onClick={(e) => { e.currentTarget.blur(); addCart(product); }} className="btn-rounded btn-blue transition px-4 py-2 mr-1">Agregar al carrito</button>
                                                <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                                    <button className="btn-rounded btn-gray transition px-4 py-2 ml-4"> Ver detalles</button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-center mt-6 space-x-2">
                                {Array.from({ length: totalPaginas }, (_, i) => (
                                    <button key={i + 1} onClick={() => setPaginaActual(i + 1)}
                                        className={`btn px-3 py-1 ${paginaActual === i + 1 ? 'btn-blue text-white' : 'bg-gray-200 text-black'}`}>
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
                                    <button className="btn-rounded py-3 w-40 btn-blue text-2xl">Volver</button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <AlertModal isOpen={isCartModalOpen} onClose={() => setIsCartModalOpen(false)} message={`${productname} agregado al carrito`} />
            <br /><br /><br />
            <Footer />
        </div >
    );
};

export default SubcategoriaPage;
