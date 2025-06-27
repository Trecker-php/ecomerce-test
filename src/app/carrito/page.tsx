'use client'

import React, { useState } from 'react';
import { ExclamationCircleIcon, TrashIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { useEffect } from 'react';
import { getCart, deleteItemCart, createSaleOrderLineWeb, createSaleOrderWeb } from '../api/requests';
import { getCookie } from 'cookies-next';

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
}

interface Line {
    id: number;
    product_odoo_id: number;
    quantity: number;
}

interface LocationData {
    warehouse_id: number;
    lines: Line[];
}

/**
 * 
 * {
    "sale_order_line_id": 12,
    "product_odoo_id": 33027,
    "name": "ADHESIVO 5033",
    "product_uom_qty": null,
    "product_uom_id": null,
    "price_unit": 28585,
    "purchase_price": null,
    "tax_id": null,
    "quantity_currently": null,
    "discount": null,
    "product_promotion_id": null,
    "combo_promotion_lne_id": null,
    "sale_order_web_id": 3
} 
 */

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

const CartItem: React.FC<CartItemProps & { onDelete: (id?: number) => void; onQuantityChange: () => void; }> = ({ id, name, quantity, token, description, price_unit, image, sale_order_line_id, onDelete, onQuantityChange }) => {
    const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
    const [modal, setModal] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
    const deleteItem = async () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            const deleteItem = await deleteItemCart(sale_order_line_id, token);

            if (deleteItem.success) {
                setModal({ message: 'Producto eliminado', isVisible: true });
                onDelete(sale_order_line_id);
                onQuantityChange();
            }
        } else {
            const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            const updatedList = lista.filter(item => item.product_id !== id);
            localStorage.setItem("listDic", JSON.stringify(updatedList));
            onDelete();
            setModal({ message: 'Producto eliminado', isVisible: true });
        }
    };
    const handleQuantityChange = (value: number) => {
        if (value < 1) return;
        setSelectedQuantity(value);
    };
    useEffect(() => {
        setSelectedQuantity(quantity)
    }, []);
    useEffect(() => {
        if (!token) {
            const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            const updated = lista.map((item: any) =>
                item.product_id === id ? { ...item, quantity: selectedQuantity } : item
            );
            localStorage.setItem("listDic", JSON.stringify(updated));
            onQuantityChange();
        } else {
            const handler = setTimeout(() => {
                createSaleOrderWeb(token).then(() => {
                    createSaleOrderLineWeb(Number(id), name, price_unit, token, selectedQuantity).then(() => {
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
        <div className="flex items-start bg-white p-6 rounded-lg mb-6 shadow-sm border border-[#1581f4]">
            <img src={image} alt={name} className="w-32 h-32 object-cover rounded-md" />
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg mb-1">{name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{description}</p>
                        <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm">Cantidad</span>
                                <div className="flex items-center space-x-2">
                                    <button
                                        type="button"
                                        onClick={() => handleQuantityChange(selectedQuantity - 1)}
                                        className="px-2 py-1 text-sm font-bold bg-gray-200 hover:bg-gray-300 rounded-lg"
                                    >
                                        –
                                    </button>
                                    <input
                                        type="integer"
                                        value={selectedQuantity.toString()}
                                        onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                                        // min={1}
                                        className="w-16 bg-white border border-gray-300 rounded-lg px-2 py-1 text-center"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleQuantityChange(selectedQuantity + 1)}
                                        className="px-2 py-1 text-sm font-bold bg-gray-200 hover:bg-gray-300 rounded-lg"
                                    >
                                        +
                                    </button>
                                    <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <span className="font-bold text-lg">${(price_unit * selectedQuantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                    <button onClick={(e) => { e.currentTarget.blur(); deleteItem(); }} className="flex items-center text-sm text-gray-600 hover:text-black">
                        <TrashIcon className="w-5 h-5 mr-1" />
                        Eliminar
                    </button>
                </div>
                {1 < 5 && (
                    <div className="bg-yellow-50 p-4 rounded-lg flex items-center mt-4 border border-yellow-200">
                        <ExclamationCircleIcon className="w-6 h-6 mr-3 text-yellow-600" />
                        <p className="text-sm text-yellow-800">Solo quedan algunos productos. Haz tu pedido pronto.</p>
                    </div>
                )}
            </div>

            {/* Renderizado condicional del modal */}
            {modal.isVisible && (
                <Modal
                    message={modal.message}
                    onClose={() => setModal({ message: '', isVisible: false })}
                />
            )}
        </div>
    );
};


export default function ShoppingCart() {
    const [cartItems, setCartItems] = useState<CartItemProps[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [noCart, setNoCart] = useState(false);
    const [noLoggin, setNoLoggin] = useState(false);
    const [Subtotal, setSubtotal] = useState(0);
    const [Discount, setDiscount] = useState(0);
    const [Total, setTotal] = useState(0);
    const [DeliveryCost, setDeliveryCost] = useState(false);
    const [emptyCart, setEmptyCart] = useState(false)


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
                        image: '/assets/prueba-prod.jpeg',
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
                        image: '/assets/prueba-prod.jpeg',
                        sale_order_line_id: item.sale_order_line_id,
                        product_odoo_id: item.product_odoo_id,
                    }));
                    setCartItems(formattedCart);
                }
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
            })));
        } else {
            setCartItems((prevItems) => prevItems.filter((item) => item.sale_order_line_id !== id));
        }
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
            if (token && token_t) {
                const cart = await getCart(token_t);
                window.location.href = '/carrito/checkout';
            }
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
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3">
                        <h2 className="text-3xl font-bold mb-6">Bolsa de compra</h2>
                        {emptyCart ? (
                            <>
                                {Array.isArray(cartItems) && cartItems.map((item, index) => (
                                    <CartItem key={index} {...item} onDelete={handleDeleteItem} onQuantityChange={subtotalUpdated} />
                                ))}
                            </>
                        ) : (<p className="text-center text-lg text-gray-600 mt-8"> Tu carrito de compras está vacío. </p>)}
                    </div>
                    <div className="lg-custom:w-1/3">
                        <br />
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-[#1581f4]">
                            <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${Subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span title="Pedidos mayores a $999.00 califican para envio gratis">
                                        Gastos de envío
                                        <br />
                                        y gestión estimados
                                    </span>
                                    {DeliveryCost ? (
                                        <span className="font-bold text-green-600">¡Gratis!</span>
                                    ) : (
                                        <span className="font-bold">$99.00</span>
                                    )}
                                </div>
                                <div className="flex justify-between text-green-600">
                                    <span>Descuento total</span>
                                    <span>-${Discount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                </div>
                                <div>
                                    <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                        <span>Total</span>
                                        {/* <span>${((Total - Discount) * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> */}
                                        <span>${(Total - Discount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                    </div>
                                    <span className="block w-full text-right text-sm font-normal text-gray-500"> *Este total incluye IVA (16%) </span>
                                </div>
                            </div>
                            <button className="w-full bg-black text-white py-4 rounded-full font-bold mb-4 hover:bg-gray-800 transition duration-300" onClick={verificar}>
                                Comprar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
            {noCart && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Error</h2>
                        <div className="mb-4">
                            <h2>Carrito vacío</h2>
                        </div>
                        <button onClick={() => { setNoCart(false) }} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
            {noLoggin && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Error</h2>
                        <div className="mb-4">
                            <p> Se requiere inicar sesión. <a href='/i' className='text-blue-700'> Haga click aqui </a></p>
                        </div>
                        <button onClick={() => { setNoLoggin(false) }} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}