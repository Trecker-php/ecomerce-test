"use client"

import { useParams } from "next/navigation";
import Navbar from "../components/navbar/Navbar";
import Link from "next/link";
import Footer from "@/app/components/footer/Footer";
import SideBar from "./SideBar";
import { useFilter } from "./FilterContext";
import { Category, Products, getCategoriesDB } from "@/app/api/requests"
import { getProductsFromCategory, paginationCategory } from "@/app/utils/requests";
import { useEffect, useState } from "react";
import AlertModal from "@/app/components/alert/AlertModal";
import { motion, AnimatePresence } from "framer-motion";


import { getProductById, getWarehouse, createSaleOrderWeb, createSaleOrderLineWeb } from "@/app/api/requests";
import { getCookie } from "cookies-next";
import { XMarkIcon, ShoppingCartIcon, ChevronLeftIcon, ChevronRightIcon, Bars3Icon } from "@heroicons/react/24/outline";
import { CircularProgress, Pagination } from "@mui/material";
import Swal from 'sweetalert2'
import { useRef } from "react";

const catData: { data: Category[] } = await getCategoriesDB()

const Pinturas = () => {
    const params = useParams();

    const tipo = params.categoria || "pinturas";
    //const categoria = params[1] || "TODOS";

    const [categoriaData, setcategoriaData] = useState<any[]>([]);
    const [categoriaOriginal, setcategoriaOriginal] = useState<any[]>([]);
    const { minPrice, setMinPrice } = useFilter();
    const { maxPrice, setMaxPrice } = useFilter();
    const [openFilter, SetOpenFilter] = useState(false);
    const [openProductDetails, SetopenProductDetails] = useState<Products | null>(null);
    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const itemsPorPagina = 10;
    let [paginaActual, setPaginaActual] = useState(1);
    {

        const pasarpagina = (event: React.ChangeEvent<unknown>, value: number) => {
            setPaginaActual(value);
        };

        useEffect(() => {
            const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
            SetOpenFilter(!isMobile);
            SetopenProductDetails(null);
        }, []);


        // bonita funcion uqe hice para abrir la descripcion de los productos en desktop o si es movil redirigirte a la pagina del producto
        {/*const openFilterCheck = (categoria: string, nombreProducto: string, product: Products) => {
            if (window.innerWidth < 768) {
                window.location.href = `/c/pinturas/${categoria}/${nombreProducto}`;
            }
            else {
                SetopenProductDetails(product)
            }
        }*/}

        {/*  useEffect(() => {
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
        }, [tipo]) */}


        const { selectedCategory, setSelectedCategory } = useFilter();
        const categories: Category[] = catData.data || [];
        const [cat, setCat] = useState<number | null>();
        const prevCatRef = useRef<number | null>(970);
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
                prevCatRef.current = cat
            }
        }, [selectedCategory]);

        const { productosVisibles, setProductosVisibles } = useFilter();
        const [hasMore, setHasMore] = useState(true);
        const loader = useRef<HTMLDivElement | null>(null);
        const [productosConcat, setProductosConcat] = useState<any[]>([])



        useEffect(() => {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasMore) {
                    setTimeout(() => {
                        setPaginaActual(prev => prev + 1);
                    }, 250);
                }
            });

            if (loader.current) {
                observer.observe(loader.current);
            }

            return () => {
                if (loader.current) {
                    observer.unobserve(loader.current);
                }
            };
        }, [hasMore, productosConcat]);
        const [query, setQuery] = useState<string | null>(null);

        useEffect(() => {
            if (!selectedCategory || !cat || !catData?.data) return;
            const fetchProducts = async () => {
                if (prevCatRef.current !== undefined && cat !== prevCatRef.current) {
                    paginaActual = 1
                    setPaginaActual(1)
                    prevCatRef.current = null

                }
                const params = new URLSearchParams(window.location.search);
                const q = params.get('query');
                setQuery(q);

                let PRODUCTOS_ITERADOS = await getProductsFromCategory(cat, undefined, undefined, tipo.toString(), paginaActual, itemsPorPagina, q);


                if (tipo !== "pinturas") {
                    if (PRODUCTOS_ITERADOS.length === 0) {
                        setHasMore(false);
                        return;
                    }
                    const categoriaSeleccionada = catData.data.find(
                        c => c.name.toUpperCase() === tipo
                    );
                    const tipoId = categoriaSeleccionada?.odoo_category_id;

                    const filtrados = PRODUCTOS_ITERADOS.filter(
                        p => p.categ_id === tipoId
                    );

                    setProductosConcat(prev => [...prev, ...filtrados]);

                    if (productosConcat.length > 0) {
                        PRODUCTOS_ITERADOS = productosConcat

                    } else {
                        PRODUCTOS_ITERADOS = filtrados

                    }
                }

                const TODOS = catData.data
                    .filter(categoria => categoria.name.toUpperCase() !== "TODOS")
                    .map((categoria) => {
                        const PRODUCTOS_FINAL = PRODUCTOS_ITERADOS
                            .filter((product: any) => product.categ_id === categoria.odoo_category_id)
                            .map((p: any) => ({
                                product_id: p.product_id,
                                name: p.name,
                                categ_id: p.categ_id,
                                category: categoria.name,
                                odoo_product_id: p.odoo_product_id,
                                img: p.img[0],
                                uom_id: p.uom_id,
                                price: p.list_price,
                                discount: p.discount,
                                description: p.description
                            }))
                            .sort((a, b) => a.uom_id - b.uom_id)
                        return {
                            category: categoria.name,
                            // href: `/c/pinturas/${categoria.name.toLowerCase()}`,
                            products: PRODUCTOS_FINAL,
                            title: "Pinturas",
                            count: PRODUCTOS_FINAL.length
                        };
                    })
                    .filter(c => c.products.length > 0);


                setcategoriaData(TODOS);
                setcategoriaOriginal(TODOS);

                setTitle(TODOS[0]?.title || "")
                setCategory(TODOS[0]?.category || "")
                setMinPrice(undefined);
                setMaxPrice(undefined);

                setProductosVisibles(PRODUCTOS_ITERADOS);
                setLoading(false)
            }
            fetchProducts();

        }, [cat, paginaActual])


        const { unitMeasure, setUnitMeasure } = useFilter();

        useEffect(() => {
            let filteredProducts = categoriaOriginal.map(cat => {
                let productosFiltrados = cat.products;

                if (minPrice !== undefined) {
                    productosFiltrados = productosFiltrados.filter((product: any) => product.price > minPrice);
                }
                if (maxPrice !== undefined) {
                    productosFiltrados = productosFiltrados.filter((product: any) => product.price < maxPrice);
                }
                if (unitMeasure !== undefined && unitMeasure === "1L") {
                    productosFiltrados = productosFiltrados.filter((product: any) => product.uom_id == 11);
                }
                if (unitMeasure !== undefined && unitMeasure === "4L") {
                    productosFiltrados = productosFiltrados.filter((product: any) => product.uom_id == 589);
                }
                if (unitMeasure !== undefined && unitMeasure === "19L") {
                    productosFiltrados = productosFiltrados.filter((product: any) => product.uom_id == 518);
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

        const reproducirsonido = () => {
            const checkmark = new Audio("/soundEffects/mark.mp3")
            checkmark.play().catch((err => { console.error(err) }))
            console.error(checkmark)
        }

        const addCart = (product: any) => {
            const token = getCookie("token");
            setProductOdooId(product.odoo_product_id)

            if (typeof token === "string") {
                createSaleOrderWeb(token).then((response) => {
                    createSaleOrderLineWeb(Number(product.odoo_product_id), product?.name || "", product?.price, token, 0, product?.img).then((response) => {
                        
                        Swal.fire({
                            title: "Producto agregado al carrito",
                            text: product?.name,
                            width: 800,
                            heightAuto: true,
                            icon: "success",
                            iconColor: "#008CFF",
                            customClass: {
                                popup: 'swal2-show',
                                icon: 'icon-grande swal2-animate-success-icon'
                            },
                            timer: 3500,
                            confirmButtonText: "Aceptar",
                            confirmButtonColor: "#008CFF",

                        })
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
                    Swal.fire({
                        title: "Producto agregado al carrito",
                        text: product.name,
                        heightAuto: true,
                        icon: "success",
                        iconColor: "#008CFF",
                        customClass: {
                            popup: 'swal2-show',
                            icon: 'icon-grande swal2-animate-success-icon'
                        },
                        timer: 3500,
                        confirmButtonText: "Aceptar",
                        confirmButtonColor: "#008CFF",

                    })

                };
                addProductToLocalStorage();
            }
        }



        return (
            <div className="bg-white min-h-screen flex flex-col text-acuario-gray">
                <Navbar />
                <div className='flex w-full'>

                    <button className="absolute left-0  z-50 sm:btn bg-white ml-3 h-10 w-10 md:bg-transparent md:shadow-none" onClick={() => SetOpenFilter(!openFilter)}>
                        {openFilter ? <ChevronLeftIcon /> : <Bars3Icon />}</button>
                    {openFilter && (
                        <div className={`w-full sw-full md:w-auto z-30  shadow-lg ${openFilter ? "sm:block" : "sm:hidden"} fixed md:relative top-0  left-0  md:mt-10 `} >
                            <AnimatePresence>
                                <motion.div key="productDetails" initial={{ x: -25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -25, opacity: 0 }} transition={{ duration: 0.3 }} >
                                    <SideBar onClose={() => SetOpenFilter(false)} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    )}
                    {loading ? (
                        <div className="flex-grow flex justify-center items-center">
                            <CircularProgress></CircularProgress>
                        </div>
                    ) : categoriaData.length > 0 ? (
                        <div className="flex w-auto ">
                            {/* el ml es para una animacion, se puede quitar, ademas creo tenia otra cosa ahi pero no recuerdo que era ejejej */}
                            <div className={`flex-1 md:px-12 md:py-8 transition-all duration-300 ${openFilter ? "ml-6" : ""}`}>


                                {categoriaData.map((subcategory) => (
                                    <div key={subcategory.category} className="mb-8 mt-6" >

                                        <h2 className="text-4xl font-extrabold flex ml-4 border-b mb-4 tracking-tight pb-2">{subcategory.category}</h2>

                                        <div className={`grid gap-2 grid-cols-2 ${openFilter ? "md:grid-cols-3  ml-full" : "md:grid-cols-4 w-full ml-full"}`}>
                                            {subcategory.products.map((product: any, index: any) => (

                                                <div key={index} onMouseEnter={() => SetopenProductDetails(product)} className="border rounded-lg w-full h-full shadow-md md:p-4 flex flex-col justify-between" >

                                                    <Link href={`/${subcategory.category.toLowerCase()}/${product.name}${product.uom_id}/`}>
                                                        <button className="block mb-2">
                                                            <img src={product.img} alt={product.name} className="w-full h-auto object-contain mx-auto transition-transform duration-300 hover:scale-105" />
                                                        </button>
                                                    </Link>
                                                    <h3 className="font-sans text-lg font-semibold text-center truncate">{product.name}</h3>
                                                    <div className="text-xl font-bold items-center w-full text-center py-4">
                                                        {/* */}
                                                            <div className={`text-sm mx-1 ${product.discount ? "" : "invisible"}`}>
                                                                <span className="font-semibold">{product.discount}%</span>
                                                                <span className="line-through text-red-600">
                                                                    ${parseFloat(product.price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                </span>
                                                            </div>
                                                        
                                                        <span className="text-3xl w-full">
                                                            ${(parseFloat(product.price) - (parseFloat(product.price) * (0.01 * parseFloat(product.discount)))).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                        </span>
                                                    </div>
                                                    <button onClick={() => { addCart(product); reproducirsonido() }} className="btn-rounded btn-blue min-w-1 py-2 flex justify-center m-2" >
                                                        <ShoppingCartIcon className="h-6 mr-2" />Agregar
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                        {hasMore && tipo !== "pinturas" && <div ref={loader} className="py-4 text-center"><CircularProgress></CircularProgress></div>}

                                    </div>
                                ))}
                                {tipo == "pinturas" && (
                                    <div className="flex justify-center mt-6 w-full">
                                        <Pagination count={paginationCategory.totalpages} page={paginaActual} variant="outlined" onChange={pasarpagina} showFirstButton showLastButton className="flex w-full h-full justify-center my-6"
                                            sx={{
                                                '& .MuiPaginationItem-root': {
                                                    flex: 1,
                                                    color: 'text-acuario-gray',
                                                    borderColor: 'white',
                                                    backgroundColor: '#008CFF',
                                                    fontSize: '1.5rem',
                                                    minHeight: '3.5rem',
                                                    minWidth: '3.5rem',
                                                }
                                            }}
                                        ></Pagination>
                                    </div>
                                )}
                            </div>  
                            <div className={`invisible md:visible w-1/4 min-w-[250px] max-w-[450px] p-5 fixed md:sticky max-h-screen scrollbar-hidden top-0 ${openProductDetails ? "opacity-100 shadow-xl" : ""}`}>
                                <AnimatePresence mode="wait">
                                    {openProductDetails && (
                                        <motion.div key="colorSelector" initial={{ x: 25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 25, opacity: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-4 h-full overflow-y-auto" >
                                            <div className="relative w-full">
                                                <button onClick={() => SetopenProductDetails(null)} className="transition-transform duration-300 hover:scale-105 absolute left-0 top-1/2 -translate-y-1/2 z-40 gap-2">
                                                    <XMarkIcon className="w-6 h-6" />
                                                </button>
                                                <h1 className="text-3xl font-bold text-center">Detalles del Producto</h1>
                                            </div>
                                            <img src={openProductDetails.img} alt={openProductDetails.name} />
                                            <div className="">
                                                <p className="text-xl font-semibold">Nombre:</p>
                                                <h2 className="text-lg break-words whitespace-normal overflow-hidden ">{openProductDetails.name}</h2>
                                            </div>
                                            <div>
                                                <p className="text-xl font-semibold">Detalles:</p>
                                                <p className="leading-relaxed">
                                                    consectetur adipiscing elit. Sed porttitor lorem a libero molestie scelerisque.
                                                    Nam volutpat eros vel nisl maximus, et euismod velit ultrices. Integer tempor,
                                                    leo interdum vehicula feugiat, nibh dui molestie purus, sit amet condimentum massa
                                                    odio in nulla. Mauris blandit euismod mi, vitae elementum mauris tincidunt vel.
                                                    Nullam dolor mi, imperdiet sed malesuada sit amet, rhoncus eget velit. Donec at
                                                    vehicula erat. Proin efficitur erat vel tortor venenatis vehicula.
                                                </p>
                                            </div>
                                            <button className="btn-rounded btn-blue min-w-1  py-2 flex justify-center m-2">Ver mas detalles</button>

                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </div>
                        </div>
                    ) : (
                        <div className="flex-grow flex">

                            <div className="items-center justify-center flex-grow px-4 text-center py-16 sm:py-24">
                                <h1 className=" text-2xl font-semibold">No hay productos diponibles de {tipo}</h1>
                            </div>
                        </div>
                    )}
                </div>
                <AlertModal isOpen={ModalCart} onClose={() => setModalCart(false)} message="Producto agregado a la bolsa de compra" />
                <Footer />
            </div>
        );
    };
}
export default Pinturas


