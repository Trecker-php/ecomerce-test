'use client'

import { motion } from "framer-motion";
import React, { useState, useEffect } from 'react';
import { ExclamationCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { getCart, deleteItemCart, createSaleOrderLineWeb, createSaleOrderWeb } from '../api/requests';
import { getCookie } from 'cookies-next';
import Swal from 'sweetalert2';

interface CartItemProps {
    id: number;
    name: string;
    description: string;
    token: string;
    quantity: number;
    price_unit: number;
    product_odoo_id: number;
    image: string;
    sale_order_line_id: number;
    color: string;
    colorName: string;
}

const Modal: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
                <h2 className="text-xl font-bold mb-4">Mensaje</h2>
                <p className="mb-4">{message}</p>
                <button
                    onClick={onClose}
                    className="w-full bg-blue-500 text-white py-2 rounded-md font-bold hover:bg-blue-600 transition duration-300"
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
};

const CartItem: React.FC<CartItemProps & { onDelete: (id?: number, color?: string) => void; onQuantityChange: () => void; }> = ({ id, name, quantity, token, description, price_unit, image, sale_order_line_id, onDelete, onQuantityChange,color,colorName }) => {
    const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
    const [modal, setModal] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
    const motionProps = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.75, ease: "easeOut" }, };
    
    const deleteItem = async () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            const deleteItem = await deleteItemCart(sale_order_line_id, token);

            if (deleteItem.success) {
                setModal({ message: 'Producto eliminado', isVisible: true });
                onDelete(sale_order_line_id);
            }
        } else {
            const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            //            const updatedList = lista.filter(item => item.product_id !== id && item.color !== color);
            const updatedList = lista.filter(item => item.color !== color);
            localStorage.setItem("listDic", JSON.stringify(updatedList));
            onDelete();
        }
    };

    const handleQuantityChange = (value: number) => {
        if (value < 1) return;
        setSelectedQuantity(value);
    };

    useEffect(() => {
        setSelectedQuantity(quantity)
    }, [quantity]);

    useEffect(() => {
        if (!token) {
            const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            const updated = lista.map((item: any) =>
                //item.product_id === id ? { ...item, quantity: selectedQuantity } : item
                item.color === color ? { ...item, quantity: selectedQuantity } : item
            );
            localStorage.setItem("listDic", JSON.stringify(updated));
            onQuantityChange();
        } else {
            const handler = setTimeout(() => {
                createSaleOrderWeb(token).then(() => {
                    createSaleOrderLineWeb(Number(id), name, price_unit, token, selectedQuantity, "", color,colorName).then(() => {
                        onQuantityChange();
                    });
                });
            }, 800);

            return () => {
                clearTimeout(handler);
            };
        }
    }, [selectedQuantity]);

    return (
        <motion.div {...motionProps}>
            <div className="bg-acuario-white rounded-xl shadow border border-gray-200 p-4 sm:p-6 mb-6 flex flex-col md:flex-row items-start gap-4">
                <img src={image[0]} alt={name} className="w-auto md:w-40 h-48 md:h-40 object-cover rounded-lg mx-auto md:mx-0" style={{ backgroundColor: color }} />
                <div className="flex flex-col flex-1 justify-between space-y-2">
                    <h3 className="font-bold text-lg md:text-xl text-center md:text-left text-acuario-gray">{name}</h3>
                    <h2 className="font-bold text-lg md:text-xl text-center md:text-left text-acuario-gray">Color:{colorName == null ? "No seleccionado":colorName}</h2>
                    <span className="font-bold text-2xl text-center md:text-left text-acuario-gray">
                        ${(price_unit * selectedQuantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-start gap-2 mt-2">
                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => handleQuantityChange(selectedQuantity - 1)} className="px-2 py-1 text-sm font-bold bg-gray-200 hover:bg-gray-300 rounded-lg transition" >
                                –
                            </button>
                            <input type="number" min="1" value={selectedQuantity} onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                                className="w-16 bg-white border border-gray-300 rounded-lg px-2 py-1 text-center" />
                            <button type="button" onClick={() => handleQuantityChange(selectedQuantity + 1)} className="px-2 py-1 text-sm font-bold bg-gray-200 hover:bg-gray-300 rounded-lg transition" >
                                +
                            </button>
                        </div>
                        <button onClick={(e) => { e.currentTarget.blur(); deleteItem(); }} className="flex items-center text-sm text-gray-600 hover:text-black" >
                            <TrashIcon className="w-5 h-5 mr-1" />
                            Eliminar
                        </button>
                    </div>
                    {1 < 5 && (
                        <div className="bg-yellow-50 p-4 rounded-lg flex items-center mt-4 border border-yellow-200 gap-2">
                            <ExclamationCircleIcon className="w-6 h-6 text-yellow-600" />
                            <p className="text-sm text-yellow-800">Solo quedan algunos productos. Haz tu pedido pronto.</p>
                        </div>
                    )}
                </div>
            </div>

            {modal.isVisible && (
                <Modal message={modal.message} onClose={() => setModal({ message: '', isVisible: false })} />
            )}
        </motion.div>
    );
};


export default function ShoppingCart() {
    const [cartItems, setCartItems] = useState<CartItemProps[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [noCart, setNoCart] = useState(false);
    const [noLoggin, setNoLoggin] = useState(false);
    const [Subtotal, setSubtotal] = useState(0);
    const [Discount, setDiscount] = useState(0);
    const [Total, setTotal] = useState(0);
    const [DeliveryCost, setDeliveryCost] = useState(false);
    const [emptyCart, setEmptyCart] = useState(false)
    const motionProps = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.75, ease: "easeOut" }, };
    useEffect(() => {
        const fetchCart = async () => {
            try {
                const token = getCookie('token');

                if (!token) {
                    const listDic: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
                    if (listDic.length) setEmptyCart(true);
                    setCartItems(listDic.map(prod => ({
                        id: prod.product_id,
                        name: prod.name,
                        description: prod.description ?? prod.descriptio ?? '',
                        token: '',
                        quantity: prod.quantity,
                        price_unit: prod.list_price,
                        product_odoo_id: prod.odoo_product_id,
                        image: prod.img,
                        color: prod.color,
                        colorName: prod.colorName,
                        sale_order_line_id: 0,
                    })));
                } else {
                    const response = await getCart(token);
                    const cartData: any[] = response?.data || [];
                    if (cartData.length) setEmptyCart(true);
                    const formattedCart = cartData.map(item => ({
                        id: item.product_odoo_id,
                        name: item.name,
                        description: item.description,
                        token,
                        quantity: item.product_uom_qty,
                        price_unit: item.price_unit,
                        image: item.img,
                        color: item.color,
                        colorName: item.colorname,
                        sale_order_line_id: item.sale_order_line_id,
                        product_odoo_id: item.product_odoo_id,
                    }));
                        setCartItems(formattedCart);
                }
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching cart:', error);
            } finally {
                subtotalUpdated();
            }
        };
        fetchCart();
    }, []);

    const handleDeleteItem = (id?: number) => {
        if (!id) {
            const listDic: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            if (listDic.length) setEmptyCart(true);
            setCartItems(listDic.map(prod => ({
                id: prod.product_id,
                name: prod.name,
                description: prod.description ?? prod.descriptio ?? '',
                token: '',
                quantity: prod.quantity,
                price_unit: prod.list_price,
                product_odoo_id: prod.odoo_product_id,
                image: '/assets/prueba-prod.jpeg',
                sale_order_line_id: 0,
                color: prod.color,
                colorName: prod.colorName,
            })));
        } else {
            setCartItems((prevItems) => prevItems.filter((item) => item.sale_order_line_id !== id));
        }
        Swal.fire({
            title: "Producto eliminado del carrito",
            text: "",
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

    const verificar = async () => {
        try {
            setIsLoading(true);
            if (!emptyCart) { setNoCart(true); return; }
            const token = getCookie('user');
            const token_t = getCookie('token');
            const listDic = localStorage.getItem("listDic");
            if (!token && !listDic) { setNoLoggin(true); return; }
            if (listDic && JSON.parse(listDic).length > 0) { window.location.href = '/carrito/checkout'; return; }
            if (token && token_t) window.location.href = '/carrito/checkout';
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const subtotalUpdated = async () => {
        var total = 0
        const token = getCookie('token');
        if (typeof token === 'string') {
            const response = await getCart(token);
            var discount = Array.isArray(response.data) ? response.data.reduce((acc: number, i: any) => acc + i.discount || 0, 0) : 0;
            var subtotal = Array.isArray(response.data) ? response.data.reduce((acc: number, i: any) => acc + (i.product_uom_qty || 0) * parseFloat(i.price_unit || 0), 0) : 0;
            total = (subtotal || 0) - (discount || 0)
            setDiscount(discount)
            setSubtotal(subtotal)
            setTotal(total)
        }
        else {
            const listDic: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            var discount: any = Array.isArray(listDic) ? listDic.reduce((acc: number, i: any) => acc + i.discount || 0, 0) : 0;
            var subtotal: any = Array.isArray(listDic) ? listDic.reduce((acc: number, i: any) => acc + (i.quantity || 0) * parseFloat(i.list_price || 0), 0) : 0;
            total = (subtotal || 0) - (discount || 0)
            setDiscount(discount)
            setSubtotal(subtotal)
            setTotal(total)
        }
        if (total < 999)
            setDeliveryCost(false)
        else
            setDeliveryCost(true)
    }

    return (
        <>
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3 -mt-4 ">
                        <h2 className="text-3xl text-acuario-gray font-bold mb-6">Bolsa de compra</h2>
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center flex-grow px-4 text-center py-16 sm:py-24">
                                <p className="text-acuario-gray text-lg animate-pulse">Cargando...</p>
                            </div>
                        ) : emptyCart ? (
                            <>
                                {Array.isArray(cartItems) && cartItems.map((item, index) => (
                                    <CartItem key={item.sale_order_line_id || item.id} {...item} onDelete={handleDeleteItem} onQuantityChange={subtotalUpdated} />
                                ))}
                            </>
                        ) : (
                            <p className="text-center text-lg text-gray-600 mt-8"> Tu carrito de compras está vacío. </p>
                        )}
                    </div>
                    <div className="lg-custom:w-1/3 pt-[43px]">
                        <div className="bg-white p-6 rounded-xl shadow border border-gray-200 sticky top-32">
                            <motion.div {...motionProps}>
                                <h2 className="text-2xl font-bold mb-4">Resumen</h2>
                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>${Subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span title="Pedidos mayores a $999.00 califican para envio gratis">
                                            Gastos de envío<br />y gestión estimados
                                        </span>
                                        {DeliveryCost ? (<span className="font-semibold text-green-500">¡Gratis!</span>) : (<span className="font-semibold">$99.00</span>)}
                                    </div>
                                    <div className="flex justify-between text-green-600">
                                        <span>Descuento total</span>
                                        <span>-${Discount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                    </div>
                                    <div className="pt-4 border-t border-gray-200">
                                        <div className="flex justify-between font-bold text-xl">
                                            <span>Total</span>
                                            <span>${(Total - Discount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                        <span className="block w-full text-right text-sm text-gray-500">*Este total incluye IVA (16%)</span>
                                    </div>
                                </div>
                                <button onClick={verificar}
                                    className="bg-blue-600 hover:bg-blue-700 active:scale-95 hover:scale-105 transition-transform text-white font-semibold py-3 rounded-xl w-full mt-4" >
                                    Comprar
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
            {noCart && (
            Swal.fire({
                    title: "Agrega un producto al carrito",
                    width: 800,
                    heightAuto: true,
                    icon: "error",
                    customClass: {
                        popup: 'swal2-show',
                        icon: 'icon-grande'
                    },
                    timer: 3500,
                    confirmButtonText: "Aceptar",
                    confirmButtonColor: "#008CFF",

                }).then(() => {
                    setNoCart(false)
})

            )
            }
            {noLoggin && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Error</h2>
                        <div className="mb-4">
                            <p> Se requiere inicar sesión. <a href='/i' className='text-acuario-blue'> Haga click aqui </a></p>
                        </div>
                        <button onClick={() => { setNoLoggin(false) }} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}