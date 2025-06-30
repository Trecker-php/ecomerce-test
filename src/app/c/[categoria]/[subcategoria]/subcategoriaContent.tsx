
import { createSaleOrderWeb, createSaleOrderLineWeb, getAllWarehouses, getCategoriesDB } from '@/app/api/requests';
import { ProductosData } from './ProductosData';
import { useParams } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { getCookie } from 'cookies-next';
import Link from 'next/link';
import useWarehouseId  from '../../../cache/page';
import Navbar from '../../../components/navbar/Navbar';
import Footer from '../../../components/footer/Footer';

import SideBar from '../SideBar';
import { FilterProvider } from '../FilterContext';
import { useFilter } from '../FilterContext';
import { getProductsDB } from "@/app/api/requests"


interface Product {
    Id: number,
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
    const [warehouse_id, setWarehouseId] = useWarehouseId();
    const [warehouses, setWarehouses] = useState<any[]>([]);
    const [isCartModalNoLoginOpen, setIsCartModalNoLoginOpen] = useState(false);
    const [isCartModalOpen, setIsCartModalOpen] = useState(false);
    const subcategoriaData = ProductosData.find(c => c.href === `/c/${categoria}/${subcategoria}`);
    const totalPaginas = Math.ceil((subcategoriaData?.products.length || 0) / itemsPorPagina);

    console.log("subcategoriaData", subcategoriaData);
    const {selectedCategory,minPrice,maxPrice,unitMeasure} = useFilter();
    const [filter,setFilter] = useState('all')
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getProductsDB();
                const responsecrudo = response.data;
                  const productosConCategoria = responsecrudo.map(product => {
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

      
     

    },[paginaActual])

        const getFilteredProducts=()=>{
            let filteredProducts = products;
            if(selectedCategory) {
            filteredProducts = filteredProducts.filter((product) => product.categoriaNombre === selectedCategory );
            }
            return filteredProducts
        }

        const filteredProducts = getFilteredProducts();
        console.log("hola1", products)

        console.log("filteredProductsFINAL", filteredProducts);


        
    const showProduct = () => {
        setIsCartModalOpen(true);
    }
    useEffect(() => {
        const fetchWarehouses = async () => {
            try {
                const response = await getAllWarehouses();
                setWarehouses(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchWarehouses();
    }, []);
    const showId = async (odoo_id: number) => {
        setWarehouseId(odoo_id);
    }
    const addCart = (product: Product) => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            setProductname(product.name);
            createSaleOrderWeb(token).then((response) => {
                console.log('createSaleOrderWeb', response);
                createSaleOrderLineWeb(Number(product.odoo_product_id), product.name, product.list_price, token, 0).then((response) => {
                    showProduct();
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
                        <p><b>{productname}</b> agregado a la carrito</p>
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
                            <SideBar></SideBar>

    <div className="container mx-auto px-4">
                    {subcategoriaData ? (
                    <>
                        <h1 className="text-2xl font-bold my-4">{subcategoriaData.category} ({subcategoriaData.products.length})</h1>
                        <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
                            {/* Ordenamiento */}
                            <div className="flex flex-col">
                                <label className="text-gray-600 text-sm mb-1" htmlFor="orden">Ordenar por</label>
                                <select
                                    id="orden"
                                    className="bg-gray-200 px-4 py-2 rounded"
                                    value={orden}
                                    onChange={(e) => {
                                        setOrden(e.target.value);
                                        setPaginaActual(1);
                                    }}
                                >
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
                            {/* <div className="flex flex-col">
                                <label className="text-gray-600 text-sm mb-1" htmlFor="orden">Selecciona la sucursal</label>
                                <select className="bg-gray-200 px-4 py-2 rounded" value={warehouse_id} onChange={(e) => showId(Number(e.target.value))}>
                                    {warehouses.map((warehouse, index) => (
                                        <option key={index} value={warehouse.odoo_id}>
                                            {warehouse.name}
                                        </option>
                                    ))}
                                </select>
                            </div> */}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {productosPaginados.map((product: any) => (
                                <div key={product.product_id} className="border rounded-lg overflow-hidden">
                                    <Link href={`/c/${categoria}/${subcategoria}/${product.product_id}`}>
                                        <img src={product.img[0]} alt={product.title} className="w-auto h-auto object-center" />
                                    </Link>
                                    <div className="p-4">
                                        <h2 className="font-bold">{product.name}</h2>
                                        <p className="text-sm text-gray-600">{product.description}</p>
                                        <p className="mt-2 font-bold">${parseFloat(product.list_price).toLocaleString('en-US')}</p>
                                        <div className=''>
                                            <button onClick={(e) => { e.currentTarget.blur(); addCart(product); }} className="mt-2 m-2 inline-block bg-green-500 text-white px-4 py-2 rounded">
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
        </div>

            
            <ModalCart
                isOpen={isCartModalOpen}
                onClose={() => setIsCartModalOpen(false)}
                title="Bolsa de compra"
                content={<p>Se agrego producto agregado a la bolsa de compra</p>}
            />
            <ModalCartNoLogin
                isOpen={isCartModalNoLoginOpen}
                onClose={() => setIsCartModalNoLoginOpen(false)}
                title="Bolsa de compra"
                content={<p>Se requiere estar logueado para agregar al carrito</p>}
            />
            <br /><br /><br />
            <Footer />
        </div>
        
    );
};

export default SubcategoriaPage;
