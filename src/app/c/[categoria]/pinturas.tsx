'use client'

import { useParams } from 'next/navigation';
import Navbar from "../../components/navbar/Navbar";
import Link from 'next/link';
import Footer from '@/app/components/footer/Footer';
import SideBar from './SideBar';
import { useFilter } from "./FilterContext";
import { Category, Products, getCategoriesDB, getProductsDB } from "@/app/api/requests"
import { getProductsFromCategory } from "@/app/utils/requests";
import { useEffect, useState } from 'react';

import { Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import DensitySmallIcon from '@mui/icons-material/DensitySmall';
const productsData = await getProductsDB()

const Pinturas = () => {

    const { categoria } = useParams();
    const [categoriaData, setcategoriaData] = useState<any[]>([]);
    const [categoriaOriginal, setcategoriaOriginal] = useState<any[]>([]);
    const { minPrice, setMinPrice } = useFilter();
    const { maxPrice, setMaxPrice } = useFilter();
    const [openFilter, SetOpenFilter] = useState(false);
    const [openProductDetails, SetopenProductDetails] = useState<Products | null>(null);


    const { selectedCategory } = useFilter();

    let cat = 0;
    if (selectedCategory === "TODOS") {
        cat = 970;
    }
    else if (selectedCategory === "ITP") {
        cat = 971;
    }
    else if (selectedCategory === "ACUARIO") {
        cat = 14;
    }
    else if (selectedCategory === "VINILICA") {
        cat = 972;
    } else if (selectedCategory === "MASTER") {
        cat = 973;
    }


    useEffect(() => {
        const fetchProducts = async () => {
            const PRODUCTOS_ITERADOS = await getProductsFromCategory(cat)
            const catData: { data: Category[] } = await getCategoriesDB()

            const TODOS = catData.data
                .filter(categoria => categoria.name.toUpperCase() !== 'TODOS')
                .map((categoria) => {
                    const PRODUCTOS_FINAL = PRODUCTOS_ITERADOS
                        .filter((product) => product.categ_id === categoria.odoo_category_id)
                        .map((p) => ({
                            name: p.name,
                            img: p.img,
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
            console.log("todos", TODOS)

        }
        fetchProducts();
    }
        , [selectedCategory])

    useEffect(() => {
        let filteredProducts = categoriaOriginal.map(cat => {
            let productosFiltrados = cat.products;

            if (minPrice !== undefined) {
                productosFiltrados = productosFiltrados.filter(product => product.price > minPrice);
            }

            if (maxPrice !== undefined) {
                productosFiltrados = productosFiltrados.filter(product => product.price < maxPrice);
            }

            return {
                ...cat,
                products: productosFiltrados
            };
        });
        filteredProducts = filteredProducts.filter(cat => cat.products.length > 0);

        console.log("ASIMON ", filteredProducts)
        setcategoriaData(filteredProducts)
    }
        , [minPrice, maxPrice, categoriaOriginal])


    console.log("evento", openProductDetails)

    return (
        <div className='bg-[#fff]'>
            
            <Navbar />
            <div className='flex'>
                <div className={` transition-all duration-300 ease-in-out top-0 left-0 shadow-lg ${openFilter ? "-translate-x-full " : "translate-x-0"}`}>
                    <SideBar></SideBar>

                </div>

                {/*container hace que se achique*/}
                <div className=' flex-1 px-12 py-8'>
                    <button className=' hover:cursor-pointer' onClick={() => SetOpenFilter(!openFilter)}>
                        <DensitySmallIcon className=''></DensitySmallIcon>
                    </button>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="md:col-span-3 bg-gray-10 p-4">
                            {categoriaData.length > 0 ? (
                                <>
                                    <h2 className="text-2xl font-bold mb-4">{categoriaData.title}</h2>
                                    {categoriaData.map((subcategory) => (
                                        <div key={subcategory.category} className="mb-8" >
                                            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-6 border-b pb-2">{subcategory.category}</h2>
                                            <div   className={`grid gap-8 grid-cols-1 sm:grid-cols-2 ${
                                                openFilter ? "md:grid-cols-4" : "md:grid-cols-3"
                                            } lg:grid-cols-4`}>
                                                {subcategory.products.map((product, index) => (
                                                    <div key={index} className="border rounded-lg shadow-md p-4 flex flex-col transform hover:scale-[1.02] hover:shadow-xl transition duration-300  bg-white">
                                                        <div></div>
                                                        <button className="block mb-2" onClick={() => SetopenProductDetails(product)}>
                                                            <img src={product.img} alt={product.name}
                                                                className="w-full h-full object-contain mx-auto transition-transform duration-300 hover:scale-105" />
                                                        </button>
                                                        <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                                                        <p className="text-gray-700 font-bold mb-2">${product.price}</p>

                                                        <div className="mt-auto flex flex-wrap gap-2">
                                                            <Button variant="contained"
                                                                onClick={() => addCart(product)}
                                                                className="bg-green-500 text-white px-4 py-2 rounded">
                                                                Agregar al carrito
                                                            </Button>
                                                            <Link href={subcategory.href}>
                                                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded inline-flex items-center gap-2">
                                                                    Ver detalles
                                                                    <SendIcon className="w-5 h-5" />
                                                                </button>
                                                            </Link>
                                                        </div>

                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <h1 className="text-2xl font-semibold mb-4">No se encontró la categoría: {categoria}</h1>
                            )}
                        </div>
                    </div>

                </div>
                <div
                    className={`w-1/4 p-5 max-h-screen scrollbar-hidden sticky top-0 overflow-y-auto overflow-x-hidden  border rounded-md shadow-lg transition-transform duration-300 ease-in-out 
                    ${openProductDetails ? "translate-x-0" : "translate-x-full"}`}>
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

            <Footer />
        </div>
    );
};

export default Pinturas;
