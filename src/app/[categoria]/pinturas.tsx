'use client'

import { useParams } from 'next/navigation';
import Navbar from "../components/navbar/Navbar";
import Link from 'next/link';
import Footer from '@/app/components/footer/Footer';
import SideBar from './SideBar';
import { useFilter } from "./FilterContext";
import { Category, Products, getCategoriesDB } from "@/app/api/requests"
import { getProductsFromCategory } from "@/app/utils/requests";
import { use, useEffect, useState } from 'react';
import AlertModal from '@/app/components/alert/AlertModal';


import { Button } from '@mui/material';
import DensitySmallIcon from '@mui/icons-material/DensitySmall';
import { getProductById, getWarehouse, createSaleOrderWeb, createSaleOrderLineWeb } from '@/app/api/requests';
import { getCookie } from 'cookies-next';
const catData: { data: Category[] } = await getCategoriesDB()


const Pinturas = () => {
    const params = useParams();

    const tipo = params.categoria || 'pinturas';
    //const categoria = params[1] || "TODOS";


    const [banner, setbanner] = useState("/assets/loading.gif");
    const [categoriaData, setcategoriaData] = useState<any[]>([]);
    const [categoriaOriginal, setcategoriaOriginal] = useState<any[]>([]);
    const { minPrice, setMinPrice } = useFilter();
    const { maxPrice, setMaxPrice } = useFilter();
    const [openFilter, SetOpenFilter] = useState(false);
    const [openProductDetails, SetopenProductDetails] = useState<Products | null>(null);
    {/*
    const itemsPorPagina = 21;
    const [paginaActual, setPaginaActual] = useState(1);

    
    const productosparapaginacion = categoriaData.flatMap(sub => 
    sub.products.map(product => ({
        ...product,
        categoria: sub.category,
        href: sub.href,
        title: sub.title
    }))
    );
    const totalPaginas = Math.ceil(productosparapaginacion.length / itemsPorPagina);

    const productosPaginados = productosparapaginacion.slice(
    (paginaActual - 1) * itemsPorPagina,
    paginaActual * itemsPorPagina
    );
    */}
    useEffect(() => {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
        SetOpenFilter(!isMobile);
        SetopenProductDetails(null);
    }, []);


    // bonita funcion uqe hice para abrir la descripcion de los productos en desktop o si es movil redirigirte a la pagina del producto
    const openFilterCheck = (categoria: string, nombreProducto: string, product: Products) => {
        if (window.innerWidth < 768) {
            window.location.href = `/c/pinturas/${categoria}/${nombreProducto}`;
        }
        else {
            SetopenProductDetails(product)
        }
    }

    useEffect(() => {
        switch (tipo) {
            case "pinturas":
                setbanner("/assets/prod.png");
                break;
            case "ITP":
                setbanner("/assets/itp.png");
                break
            case "VINILICA":
                setbanner("/assets/vinilica.png");
                break
            case "MASTER":
                setbanner("/assets/MASTER.png");
                break;

            default:
                break
        }



    }, [tipo])



    const { selectedCategory, setSelectedCategory } = useFilter();
    const categories: Category[] = catData.data || [];
    const [cat, setCat] = useState<number | null>();
    const { paramCheck, setParamCheck } = useFilter();
    useEffect(() => {
        const PARAMS = () => {
            if (tipo === "pinturas") {
                setSelectedCategory("TODOS");
            }
            else {
                setSelectedCategory(tipo.toString());
            }

        }
        if (tipo) {
            PARAMS();
        }
    }, [tipo]);
    setParamCheck(tipo.toString());

    useEffect(() => {
        const fetchCategoryId = async () => {
            const categoriaEncontrada = categories.find(
                (c) => c.name.toUpperCase() === selectedCategory.toUpperCase());
            if (categoriaEncontrada) {
                setCat(categoriaEncontrada.odoo_category_id)

            }

        }

        if (selectedCategory) {
            fetchCategoryId();
        }
    }, [selectedCategory]);

    const { productosVisibles, setProductosVisibles } = useFilter();

    useEffect(() => {
        if (!selectedCategory || !cat || !catData?.data) return;

        const fetchProducts = async () => {

            const PRODUCTOS_ITERADOS = await getProductsFromCategory(cat, undefined, undefined, tipo.toString());
            const TODOS = catData.data
                .filter(categoria => categoria.name.toUpperCase() !== 'TODOS')
                .map((categoria) => {
                    const PRODUCTOS_FINAL = PRODUCTOS_ITERADOS
                        .filter((product) => product.categ_id === categoria.odoo_category_id)
                        .map((p) => ({
                            product_id: p.product_id,
                            name: p.name,
                            img: p.img,
                            uom_id: p.uom_id,
                            price: p.list_price,
                            description: p.description
                        }));

                    return {
                        category: categoria.name,
                        href: `/c/pinturas/${categoria.name.toLowerCase()}`,
                        products: PRODUCTOS_FINAL,
                        title: 'Pinturas',
                    };
                })
                .filter(c => c.products.length > 0);
            setcategoriaData(TODOS);
            setcategoriaOriginal(TODOS);
            setMinPrice(undefined);
            setMaxPrice(undefined);

            setProductosVisibles(PRODUCTOS_ITERADOS);

        }
        fetchProducts();

    }
        , [cat])
    const { unitMeasure, setUnitMeasure } = useFilter();

    useEffect(() => {
        let filteredProducts = categoriaOriginal.map(cat => {
            let productosFiltrados = cat.products;

            if (minPrice !== undefined) {
                productosFiltrados = productosFiltrados.filter(product => product.price > minPrice);
            }

            if (maxPrice !== undefined) {
                productosFiltrados = productosFiltrados.filter(product => product.price < maxPrice);
            }
            if (unitMeasure !== undefined && unitMeasure === "1L") {
                productosFiltrados = productosFiltrados.filter(product => product.uom_id == 11);
            }
            if (unitMeasure !== undefined && unitMeasure === "4L") {
                productosFiltrados = productosFiltrados.filter(product => product.uom_id == 589);
            }
            if (unitMeasure !== undefined && unitMeasure === "19L") {
                productosFiltrados = productosFiltrados.filter(product => product.uom_id == 518);
            }

            return {
                ...cat,
                products: productosFiltrados
            };
        });
        filteredProducts = filteredProducts.filter(cat => cat.products.length > 0);

        setcategoriaData(filteredProducts)
    }
        , [minPrice, maxPrice, categoriaOriginal, unitMeasure]);


    const [product_odoo_id, setProductOdooId] = useState("");
    const [ModalCart, setModalCart] = useState(false);


    const showProduct = (sku: string) => {
        setModalCart(true);
    }

    const addCart = (product) => {
        const token = getCookie("token");

        if (typeof token === "string") {
            createSaleOrderWeb(token).then((response) => {
                createSaleOrderLineWeb(Number(product_odoo_id), product?.name || '', price_product, token, 0).then((response) => {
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
                setModalCart(true);
            };
            addProductToLocalStorage();
        }
    }


    return (
        <div className='bg-[#fff] '>
            <Navbar />
            <div className='flex w-full'>
                <div className={`fixed md:relative w-full  sw-full md:w-auto  transition-transform duration-300 ease-in-out z-30 top-0 left-0 shadow-lg ${openFilter
                    ? 'translate-y-0 md:translate-x-0 md:translate-y-0' : '-translate-y-full md:-translate-x-full md:translate-y-0'}
                ${openFilter ? "block" : "hidden"} md:block`}>
                    <div className='sticky top-0'>
                        <SideBar onClose={() => SetOpenFilter(false)}></SideBar>
                    </div>
                </div>
                {/*container hace que se achique*/}
                <div className=' flex-1 md:px-12 md:py-8 '>
                    <button className=' hover:cursor-pointer' onClick={() => SetOpenFilter(!openFilter)}>
                        <DensitySmallIcon className=''></DensitySmallIcon>
                    </button>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-1 md:gap-6">
                        <div className='w-full items-center justify-center' >
                            <img className='w-full object-cover ' src={banner}></img>
                        </div>
                        <div className="md:col-span-3 bg-gray-10 p-4">
                            {categoriaData.length > 0 ? (
                                <>
                                    <h2 className="text-2xl font-bold mb-4">{categoriaData.title}</h2>
                                    {categoriaData.map((subcategory) => (
                                        <div key={subcategory.category} className="mb-8" >
                                            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-6 border-b pb-2">{subcategory.category}</h2>
                                            <div className={`grid gap-2 md:gap-8 grid-cols-2 sm:grid-cols-2 
                                            ${openFilter ? "md:grid-cols-4 lg:grid-cols-5" : "md:grid-cols-3 lg:grid-cols-4"}
                                        `}
                                            >
                                                {subcategory.products.map((product, index) => (
                                                    <div key={index} className="md:border md:rounded-lg w-full shadow-md md:p-4 flex flex-col transform hover:scale-[1.02] hover:shadow-xl transition duration-300  bg-white"
                                                        onMouseEnter={() => SetopenProductDetails(product)}>
                                                        <Link href={`/c/categoria/${subcategory.category.toLowerCase()}/${product.product_id}`}>
                                                            <button className="block mb-2" onClick={() => openFilterCheck(product.categoriaNombre, product.name, product)}>
                                                                <img src={product.img} alt={product.name}
                                                                    className="w-full h-30 object-contain mx-auto transition-transform duration-300 hover:scale-105" />
                                                            </button>
                                                        </Link>
                                                        <h3 className="text-lg text-center md:text-left font-semibold mb-1">{product.name}</h3>
                                                        <p className="text-gray-700 text-center md:text-left font-bold mb-2">${product.price}</p>
                                                        <div className="mt-auto  items-center flex w-full flex-wrap gap-2 mb-4 md:mb-0 ml-1 md:ml-0">
                                                            <button
                                                                onClick={() => addCart(product)}
                                                                className="btn-rounded btn-blue  transition px-4 py-2 mr-1">
                                                                Agregar al carrito
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <h1 className="text-2xl font-semibold mb-4">No hay productos diponibles de {tipo}</h1>
                            )}
                        </div>
                    </div>
                </div>
                <div
                    className={`w-1/4 p-5  fixed md:sticky max-h-screen scrollbar-hidden  top-0 overflow-y-auto overflow-x-hidden invisible md:visible  border rounded-md shadow-lg transition-transform duration-300 ease-in-out 
                    ${openProductDetails ? "opacity-100 scale-100 pointer-events-auto" : " opacity-0 scale-95 pointer-events-none"}`
                    }>
                    {openProductDetails && (
                        <>
                            <button onClick={() => SetopenProductDetails(null)}>CERRAR </button>
                            <h1 className="text-2xl font-bold mb-10 mt-4">Detalles del Producto</h1>
                            <img src={openProductDetails.img} alt={openProductDetails.name}
                                className=" transition-transform duration-300 hover:scale-105" />
                            <p className="text-sm font-semibold mb-2 text-gray-700">Nombre</p>
                            <h1>{openProductDetails.name}</h1>
                            <h1>{openProductDetails.list_price}</h1>
                            <p className="text-sm font-semibold mb-2 text-gray-700">Detalles</p>
                            <p className="text-sm font-semibold mb-2 text-gray-700">{openProductDetails.description}</p>
                        </>
                    )}
                </div>
            </div>
            <AlertModal isOpen={ModalCart} onClose={() => setModalCart(false)} message="Producto agregado a la bolsa de compra" />
            <Footer />
        </div>
    );
};
export default Pinturas;
