"use client"

import AlertModal from '@/app/components/alert/AlertModal';
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/app/components/navbar/Navbar";
import Link from "next/link";
import Footer from "@/app/components/footer/Footer";
import { getColors, getProductById, createSaleOrderWeb, createSaleOrderLineWeb } from "@/app/api/requests";
import { getCookie } from "cookies-next";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
    product_id: number;
    name: string;
    default_code: string;
    barcode: string;
    list_price: number;
    uom_id: number;
    odoo_product_id: string;
    img: string[];
    description: number;
    discount: number;
    title: number;
}
interface ColorType {
    name: string;
    tailwind: string;
    variants: string[];
};


const ProductPage = () => {
    const { sku, categoria, subcategoria } = useParams();
    const decodedSku = (typeof sku === "string" ? sku : "")
        .split(":")[0]         // Obtiene solo la parte antes de ":"
        .split("-").pop();      // Toma la última parte después de "-"
    const skuNumber = decodedSku ? decodedSku.match(/^\d+/)?.[0] || "" : "";
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [selectedImage, setSelectedImage] = useState("");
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
            const fetchedProduct = await getProductById(Number(skuNumber));
            const colorsList = await getColors();
            setColorsList(colorsList);
            setVariants(fetchedProduct.variants);
            setProduct(fetchedProduct.data);
            setLoading(false);
            if (fetchedProduct.data) {
                setSelectedUom(fetchedProduct.data.uom_id);
                setSelectedImage(fetchedProduct.data.img[0]);
                setProductOdooId(fetchedProduct.data.odoo_product_id);
                setPriceProduct(fetchedProduct.data.list_price);
            }
        };
        fetchProduct();
    }, [decodedSku]);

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
                setModalCart(true);
            };
            addProductToLocalStorage();
        }
    }

    return (
        <div className="bg-acuario-white min-h-screen flex flex-col text-acuario-gray">
            <Navbar />
            <main className="flex-grow">
                {loading ? (
                    <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-16 sm:py-24">
                        <p className="text-acuario-gray text-lg animate-pulse">Cargando...</p>
                    </div>
                ) : !product ? (
                    <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-40 sm:py-24">
                        <h1 className="text-3xl sm:text-4xl font-bold text-acuario-gray mb-6">Producto no encontrado</h1>
                        <Link href={`/c/${categoria}/${subcategoria}/`} className="w-full max-w-xs sm:max-w-sm">
                            <button className="btn-rounded btn-blue w-full py-3 " >
                                Volver a la categoría
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="container mx-auto px-4 py-10 text-acuario-gray">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-1/2 space-y-4">
                                <div className="flex gap-4">
                                    <div className="lex flex-col gap-2 w-1/5">
                                        {product.img?.map((image, index) => (
                                            <img key={index} src={image} alt={`${product.title} vista ${index + 1}`} onClick={() => setSelectedImage(image)}
                                                className={`w-full aspect-square object-cover rounded-xl border-2 cursor-pointer transition bg
                                                ${selectedImage === image ? "border-acuario-blue" : "border-transparent hover:border-gray-300"}`} style={{ backgroundColor: xxx }} />
                                        ))}
                                    </div>
                                    <div className="w-4/5"><img src={selectedImage} alt={product.name} className="w-full h-auto rounded-xl" style={{ backgroundColor: xxx }} />
                                    </div>
                                </div>
                            </div>
                            <div className="md:w-1/2 space-y-4">
                                <h2 className="text-4xl font-semibold">{product.name}</h2>
                                <p className="text-3xl sm:text-4xl font-extrabold">
                                    ${(product.list_price - ((product.discount / 100) * product.list_price)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                                {product.discount > 0 && (
                                    <p className="text-sm text-red-600">
                                        {product.discount}% de descuento • Antes: ${product.list_price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </p>
                                )}
                                <p className="text-sm">Categoría: {subcategoria}</p>
                                <p className="text-sm">Código de barras: {product.barcode}</p>
                                <div className="flex flex-col space-y-3 pt-4 w-full max-w-sm">
                                    {[11, 589, 518].includes(product.uom_id) && (
                                        <div className="flex flex-col sm:flex-row gap-3 w-full">
                                            {uomButtons.map(({ uomId, label }) => {
                                                const isAvailable = variants.some(product => product.uom_id === uomId);
                                                const isSelected = selectedUom === uomId;
                                                return (
                                                    <button key={uomId} onClick={() => { searchProd(uomId); setSelectedUom(uomId); }} disabled={!isAvailable}
                                                        className={`py-2 btn-rounded w-full sm:w-1/2 ${isSelected ? "bg-acuario-blue" : "btn-gray hover:bg-gray-300"} ${!isAvailable ? "opacity-50 cursor-not-allowed" : ""} `}>
                                                        {label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                    <button onClick={() => { addCart(); setModalCart(true); }} className="btn-rounded btn-blue py-3 text-xl">Agregar a la bolsa de compra</button>
                                    <button onClick={() => { setIsStockModalOpen(true) }} className="btn-rounded btn-gray py-3" >Checar existencias por sucursal</button>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                                        <button onClick={() => setColors(!Colors)} className="btn-rounded btn-gray py-3 sm:w-1/2" >Ver colores</button>
                                        <Link href={`/c/${categoria}/${subcategoria}/`} className="btn-rounded btn-blue py-3 sm:w-1/2 text-center">Volver</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <AnimatePresence>
                            {Colors && (
                                <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -50, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} >
                                    <br />
                                    <div className="flex gap-6">
                                        <div className="flex flex-col gap-2 w-[150px]">
                                            {colorsList?.map((c) => (
                                                <button key={c.name} onClick={() => setSelectedColor(c)} style={{ backgroundColor: c.variants[0] }}
                                                    className={`text-center border-gray-50 shadow-2xl py-2 rounded-full duration-300 hover:scale-105 font-semibold ${selectedColor?.name === c.name ? "ring-4 ring-accent" : ""}`} >
                                                    {c.name}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedColor ? (
                                                selectedColor.variants.map((variant: any, index: any) => (
                                                    <div key={index}>
                                                        <button className="w-20 h-20 rounded-full shadow" style={{ backgroundColor: variant }} title={variant} onClick={() => { setXxx(variant) }} />
                                                        <p className='ml-2'>{variant}</p>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-40 sm:py-24 ml-48">
                                                    <h1 className="text-3xl sm:text-4xl font-bold text-acuario-gray mb-6">Selecciona un color para ver variantes</h1>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </main>
            <AlertModal isOpen={ModalCart} onClose={() => setModalCart(false)} message="Producto agregado a la bolsa de compra" />
            <AlertModal isOpen={noUom} onClose={() => setNoUom(false)} message="Presentación no disponible" />
            <Footer />
        </div>
    );
};

export default ProductPage;