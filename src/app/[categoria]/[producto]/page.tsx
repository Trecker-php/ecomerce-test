"use client"

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import AlertModal from '@/app/components/alert/AlertModal';
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/app/components/navbar/Navbar";
import Link from "next/link";
import Footer from "@/app/components/footer/Footer";
import { getColors, createSaleOrderWeb, getProductById, createSaleOrderLineWeb, searchProducts } from "@/app/api/requests";
import { getCookie } from "cookies-next";
import { motion, AnimatePresence } from "framer-motion";
import Offers from "../../components/ofertas/Offers";
import Swal from "sweetalert2";
interface Product {
    product_id: number;
    name: string;
    default_code: string;
    barcode: string;
    list_price: number;
    uom_id: number;
    odoo_product_id: string;
    img: string[];
    description: string;
    discount: number;
    title: string;
}
interface ColorType {
    name: string;
    tailwind: string;
    variants: string[];
};

const ProductPage = () => {
    const idproducto = useParams();
    const parametros = idproducto?.producto || [];
    const tipo = parametros

    const decodedsku = decodeURIComponent(String(tipo))
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [selectedImage, setSelectedImage] = useState("");
    const [categoria, setCategoria] = useState("");
    const [product_odoo_id, setProductOdooId] = useState("");
    const [price_product, setPriceProduct] = useState(0);
    const [isStockModalOpen, setIsStockModalOpen] = useState(false);
    const [Colors, setColors] = useState(false);
    const [ModalCart, setModalCart] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedUom, setSelectedUom] = useState(0);
    const [noUom, setNoUom] = useState(false);
    const [variants, setVariants] = useState<Product[]>([]);
    const uomButtons = [{ uomId: 11, label: "1 Lt" }, { uomId: 589, label: "4 Lt" }, { uomId: 518, label: "19 Lt" },];
    const [selectedColor, setSelectedColor] = useState<ColorType | null>(null);
    const [colorsList, setColorsList] = useState<ColorType[]>([]);
    const [xxx, setXxx] = useState("");
    const [showArrow, setShowArrow] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [Info, setInfo] = useState(false)

    useEffect(() => {
        if (xxx) {
            setShowArrow(true);
            const timeout = setTimeout(() => setShowArrow(false), 4000); // se oculta tras 4s
            return () => clearTimeout(timeout);
        }
    }, [xxx]);
    const searchProd = async (uom_id: number) => {
        const p = variants.find(v => v.uom_id === uom_id);
        if (p) {
            setProduct(p);
            setSelectedImage(p.img[0]);
            setProductOdooId(p.odoo_product_id);
            setPriceProduct(p.list_price);
        }
        else { setNoUom(true); return; }
    }

    useEffect(() => {
        const fetchProduct = async () => {
            const fetchedProduct = await searchProducts(decodedsku);
            const colorsList = await getColors();
            setVariants(fetchedProduct);
            setColorsList(colorsList);
            setProduct(fetchedProduct[0]);
            setLoading(false);
            if (fetchedProduct) {
                setSelectedImage(fetchedProduct[0].img[0]);
                setCategoria(fetchedProduct.categ_id);
                setProductOdooId(fetchedProduct.odoo_product_id);
                setPriceProduct(fetchedProduct.list_price);
            }
        };
        fetchProduct();
    }, [tipo]);


    const showProduct = (sku: string) => {
        setModalCart(true);
    }

    const addCart = () => {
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
                Swal.fire({
                    title: "Producto agregado al carrito",
                    text: product.name,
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
            };
            addProductToLocalStorage();
        }
    }

    return (
        <div className="bg-acuario-white min-h-screen flex flex-col text-acuario-gray overflow-hidden">
            <Navbar />
            <main className="flex-grow">
                {!loading && product && (
                    <div className="md:w-96 z-50 ml-3">
                        <Link href={`/${idproducto.categoria.toString().toUpperCase()}`} ><ChevronLeftIcon className="h-10 w-10" /></Link>
                    </div>
                )}
                {loading ? (
                    <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-16 sm:py-24">
                        <p className="text-lg animate-pulse">Cargando...</p>
                    </div>
                ) : !product ? (
                    <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-40 sm:py-24">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-6">Producto no encontrado</h1>
                        {/*/${subcategoria}/*/}
                        <Link href={`/c/${categoria}`} className="w-full max-w-xs sm:max-w-sm">
                            <button className="w-full bg-gray-200 py-3 rounded-full font-semibold hover:bg-gray-300 transition " >
                                Volver a la categoría
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="container mx-auto px-4 py-10">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-1/2 space-y-4 flex-shrink-0">
                                <div className="flex gap-4">
                                    <div className="flex-col gap-2 w-1/5">
                                        {product.img?.map((image, index) => (
                                            <img key={index} src={image} alt={`${product.title} vista ${index + 1}`} onClick={() => setSelectedImage(image)}
                                                className={`w-full aspect-square object-cover rounded-xl border-2 cursor-pointer transition bg
                                                ${selectedImage === image ? "border-acuario-blue" : "border-transparent hover:border-gray-300"}`} style={{ backgroundColor: xxx }} />
                                        ))}
                                    </div>
                                    <div className="w-4/5">
                                        <img src={selectedImage} alt={product.name} onClick={() => setShowModal(true)} className="hover:cursor-pointer w-full h-auto rounded-xl" style={{ backgroundColor: xxx }} />
                                    </div>
                                    <AnimatePresence>
                                        {showModal && (
                                            <motion.div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4 rounded"
                                                onClick={() => setShowModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} >
                                                <div onClick={() => setShowModal(false)} >
                                                    <img style={{ backgroundColor: xxx }} src={selectedImage} alt={product.name} className="max-w-full max-h-full" />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <div className="md:w-1/2 space-y-4">
                                <AnimatePresence mode="wait">
                                    {Colors ? (
                                        <motion.div key="colorSelector" initial={{ x: 25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 25, opacity: 0 }} transition={{ duration: 0.3 }} >
                                            <div className="md:w-[800px] md:self-start">
                                                <div className="relative w-full">
                                                    <button onClick={() => setColors(!Colors)} className="transition-transform duration-300 hover:scale-105 absolute left-0 top-1/2 -translate-y-1/2 z-40 gap-2" >
                                                        <ChevronLeftIcon className="h-10 w-10" />
                                                    </button>
                                                    <span className="block text-center text-2xl sm:text-3xl font-bold">Selecciona un color</span>
                                                </div>
                                                <div className="flex flex-wrap justify-center gap-2">
                                                    {colorsList?.map((c) => (
                                                        <button key={c.name} onClick={() => setSelectedColor(c)}
                                                            style={c.tailwind.length > 1 ? { backgroundImage: `linear-gradient(135deg, ${c.tailwind})` } : { backgroundColor: c.tailwind[0] }}
                                                            className={`btn-rounded py-2 px-4 font-semibold ${selectedColor?.name === c.name ? "opacity-50" : ""}`}>
                                                            {c.name}
                                                        </button>
                                                    ))}
                                                </div>
                                                {selectedColor ? (
                                                    <motion.div key={selectedColor?.name} initial={{ x: 25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 25, opacity: 0 }} transition={{ duration: 0.3 }} >
                                                        <div className="flex flex-wrap justify-center gap-4 mt-4 max-h-72 overflow-y-auto">
                                                            {selectedColor.variants.map((variant: any, index) => (
                                                                <div key={index} className="flex flex-col items-center">
                                                                    <button className="w-20 h-20 btn shadow-xl" style={{ backgroundColor: variant.hex }} onClick={() => setXxx(variant.hex)} />
                                                                    <p className="mt-2 text-sm text-center">
                                                                        {variant.name.split(" ").slice(0, 1).join(" ")}<br />
                                                                        {variant.name.split(" ").slice(1).join(" ")}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                ) : (
                                                    <div className="flex flex-col justify-center flex-grow px-4 text-center py-40 sm:py-24">
                                                        <h1 className="text-3xl sm:text-4xl font-bold">Selecciona un color para ver variantes</h1>
                                                    </div>
                                                )}
                                                <div />
                                            </div>
                                        </motion.div>
                                    ) : Info ? (
                                        <motion.div key="Info" initial={{ x: 25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 25, opacity: 0 }} transition={{ duration: 0.3 }} >
                                            <div className="md:w-[800px] md:self-start">
                                                <div className="relative w-full">
                                                    <button onClick={() => { setInfo(!Info) }} className="transition-transform duration-300 hover:scale-105 absolute left-0 top-1/2 -translate-y-1/2 z-40 gap-2" >
                                                        <ChevronLeftIcon className="h-10 w-10" />
                                                    </button>
                                                    <span className="block text-center text-2xl sm:text-3xl font-bold">{product.name}</span>
                                                </div>
                                                <span>
                                                    <b>Lorem ipsum dolor sit amet:</b><br />
                                                    <span className="font-inter">
                                                        Consectetur adipiscing elit. Sed porttitor lorem a libero molestie scelerisque. Nam volutpat eros vel nisl maximus, et euismod velit ultrices.
                                                        Integer tempor, leo interdum vehicula feugiat, nibh dui molestie purus, sit amet condimentum massa odio in nulla. Mauris blandit euismod mi, vitae elementum mauris tincidunt vel
                                                        Nullam dolor mi, imperdiet sed malesuada sit amet, rhoncus eget velit. Donec at vehicula erat. Proin efficitur erat vel tortor venenatis vehicula.
                                                    </span>
                                                    <br />
                                                    <b>Vestibulum eget sem bibendum:</b><br />
                                                    <span className="font-roboto">
                                                        Congue sapien at, ultricies diam. Donec venenatis bibendum maximus. Mauris mollis turpis a ex aliquet, vitae rhoncus velit scelerisque.
                                                        Maecenas convallis ex sit amet tellus auctor dignissim sed ut dui. Mauris ex urna, posuere et lobortis eu, ornare vel nunc. Quisque sed felis vel sem eleifend sodales sit amet quis diam.
                                                        Ut at purus id eros pulvinar egestas ut vitae elit.
                                                    </span>
                                                    <br />
                                                    <b>Praesent mi orci:</b><br />
                                                    <span className="font-worksans">
                                                        Fermentum ac suscipit vitae, sagittis in nulla. Nam sodales, nisl eget pellentesque scelerisque, justo nisi aliquet nisi, quis aliquet ipsum mauris sit amet metus.
                                                        Maecenas viverra tortor et nisl lacinia semper. Pellentesque malesuada vulputate metus ac ornare. Duis felis sapien, pharetra sit amet sapien eget, ultricies pretium mauris.
                                                        Donec pulvinar imperdiet mauris eget imperdiet. Donec id dolor dolor.
                                                    </span>
                                                </span>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div key="productDetails" initial={{ x: -25, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -25, opacity: 0 }} transition={{ duration: 0.3 }} >
                                            <div className="md:w-[800px] md:self-start">
                                                <h2 className="text-4xl font-semibold">{product.name}</h2>
                                                <p className="flex text-3xl sm:text-4xl font-extrabold md:mt-2">
                                                    ${(product.list_price - ((product.discount / 100) * product.list_price)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    {product.discount > 0 && (
                                                        <div className="ml-2 text-sm">
                                                            <span className="mx-1 font-semibold">
                                                                {product.discount}% de descuento
                                                            </span>
                                                            <br />
                                                            <span className="mx-1 line-through text-red-600">
                                                                Antes: ${product.list_price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                            </span>
                                                        </div>
                                                    )}
                                                </p>
                                                <p className="text-sm md:mt-2">Categoría: {idproducto.categoria}</p>
                                                <p className="text-sm">Código de barras: {product.barcode}</p>
                                                <div className="flex flex-col space-y-3 pt-4 w-full max-w-sm">
                                                    {[11, 589, 518].includes(product.uom_id) && (
                                                        <div className="flex flex-row gap-3 w-full">
                                                            {uomButtons.map(({ uomId, label }) => {
                                                                const isAvailable = variants.some(product => product.uom_id === uomId);
                                                                const isSelected = selectedUom === uomId;
                                                                return (
                                                                    <button key={uomId} onClick={() => { searchProd(uomId); setSelectedUom(uomId); }} disabled={!isAvailable}
                                                                        className={`py-2 btn-rounded w-full sm:w-1/2 ${isSelected ? "bg-acuario-blue" : "btn-gray"} ${!isAvailable ? "opacity-50 cursor-not-allowed" : ""} `}>
                                                                        {label}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    )}
                                                    <button onClick={() => { addCart(); setModalCart(true); }} className="btn-rounded bg-acuario-blue text-xl py-3 w-full" >Agregar al carrito</button>
                                                    <div className="flex flex-col space-y-3 w-full max-w-sm">
                                                        <div className="flex flex-row gap-3 w-full">
                                                            <button onClick={() => { setInfo(!Info) }} className="flex items-center justify-center gap-2 btn-rounded btn-gray py-3 w-1/2" >
                                                                Ficha tecnica<ChevronRightIcon className="h-5 w-5" />
                                                            </button>
                                                            <button onClick={() => { setColors(!Colors) }} className="flex items-center justify-center gap-2 btn-rounded btn-gray py-3 w-1/2" >
                                                                Ver colores<ChevronRightIcon className="h-5 w-5" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                )}
            </main >
            <AlertModal isOpen={ModalCart} onClose={() => setModalCart(false)} message="Producto agregado a la bolsa de compra" />
            <AlertModal isOpen={noUom} onClose={() => setNoUom(false)} message="Presentación no disponible" />
            <br /><br />
            <Offers />
            <Footer />
        </div >
    );
};

export default ProductPage;
