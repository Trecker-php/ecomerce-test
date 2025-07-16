"use client"

import AlertModal from '@/app/components/alert/AlertModal';
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/app/components/navbar/Navbar";
import Link from "next/link";
import Footer from "@/app/components/footer/Footer";
import { getProductById, getWarehouse, createSaleOrparametrosderWeb, createSaleOrderLineWeb, searchProducts } from "@/app/api/requests";
import { getCookie } from "cookies-next";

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

const ProductPage = () => {
    const idproducto = useParams();
    const parametros = idproducto?.producto || [];
    const tipo = parametros

    const skuNumber = tipo;
    const decodedsku =decodeURIComponent(String(tipo))
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [selectedImage, setSelectedImage] = useState("");
    const [categoria, setCategoria] = useState("");
    const [product_odoo_id, setProductOdooId] = useState("");
    const [price_product, setPriceProduct] = useState(0);
    const [isStockModalOpen, setIsStockModalOpen] = useState(false);
    /////////////////////////////////////////////////////////////////////
    const [Colors, setColors] = useState(false);
    const [ModalCart, setModalCart] = useState(false);
    const [loading, setLoading] = useState(true);
    /////////////////////////////////////////////////////////////////////
    useEffect(() => {
        const fetchProduct = async () => {
            const fetchedProduct = await searchProducts(decodedsku);
            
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
                        {/*/${subcategoria}/*/ }
                        <Link href={`/c/${categoria}`} className="w-full max-w-xs sm:max-w-sm">
                            <button className="w-full bg-gray-200 py-3 rounded-full font-semibold hover:bg-gray-300 transition text-acuario-gray" >
                                Volver a la categoría
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="container mx-auto px-4 py-10 text-acuario-gray">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-1/2 space-y-4">
                                <div className="flex gap-4">
                                    <div className="flex flex-col gap-2 w-1/5">
                                        {product.img?.map((image, index) => (
                                            <img key={index} src={image} alt={`${product.title} vista ${index + 1}`} onClick={() => setSelectedImage(image)}
                                                className={`w-full aspect-square object-cover rounded-xl border-2 cursor-pointer transition
                                                ${selectedImage === image ? "border-acuario-blue" : "border-transparent hover:border-gray-300"}`} />
                                        ))}
                                    </div>
                                    <div className="w-4/5"><img src={selectedImage} alt={product.name} className="w-full h-auto" /></div>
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
                                <p className="text-sm">Categoría: {categoria}</p>
                                <p className="text-sm">Código de barras: {product.barcode}</p>
                                <div className="flex flex-col space-y-3 pt-4 w-full max-w-sm">
                                    <button onClick={() => { addCart(); setModalCart(true); }} className="bg-acuario-blue text-xl py-3 rounded-full font-semibold hover:bg-blue-500 transition w-full" >
                                        Agregar a la bolsa de compra
                                    </button>
                                    <button onClick={() => { setIsStockModalOpen(true), console.log(product) }} className="bg-gray-200 py-3 rounded-full font-semibold hover:bg-gray-300 transition w-full" >
                                        Checar existencias por sucursal
                                    </button>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                                        <button onClick={() => setColors(true)} className="bg-gray-200 py-3 rounded-full font-semibold hover:bg-gray-300 transition w-full sm:w-1/2" >
                                            Ver colores
                                        </button>
                                        <Link href={`/c/${categoria}`} className="bg-acuario-blue py-3 rounded-full font-semibold hover:bg-blue-500 transition w-full sm:w-1/2 text-center">
                                            Volver
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <AlertModal isOpen={ModalCart} onClose={() => setModalCart(false)} message="Producto agregado a la bolsa de compra" />
            <AlertModal isOpen={Colors} onClose={() => setColors(false)} message="Hola" />
            <Footer />
        </div>
    );
};

export default ProductPage;
