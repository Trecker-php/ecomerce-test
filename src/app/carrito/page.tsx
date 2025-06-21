'use client'

import React, { useState } from 'react';
import { ExclamationCircleIcon, TrashIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { useEffect } from 'react';
import { getCart, deleteItemCart, getAllWarehouses, checkExistencesByWarehouse, createSaleOrderLineWeb, createSaleOrderWeb } from '../api/requests';
import { getCookie } from 'cookies-next';
import useWarehouseId from '../cache/page';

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

const CartItem: React.FC<CartItemProps & { onDelete: (id: number) => void; onQuantityChange: () => void; }> = ({ id, name, quantity, token, description, price_unit, image, sale_order_line_id, onDelete, onQuantityChange }) => {
    const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
    const [modal, setModal] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
    const deleteItem = async () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            console.log('sale_order_line_id', sale_order_line_id);

            const deleteItem = await deleteItemCart(sale_order_line_id, token);

            if (deleteItem.success) {
                setModal({ message: 'Producto eliminado', isVisible: true });
                onDelete(sale_order_line_id);
                onQuantityChange();
            }
        } else {
            setModal({ message: 'Favor de iniciar sesión', isVisible: true });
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
        const handler = setTimeout(() => {
            createSaleOrderWeb(token).then(() => {
                console.log('selectedQuantity: ', selectedQuantity)
                createSaleOrderLineWeb(Number(id), name, price_unit, token, selectedQuantity).then(() => {
                    onQuantityChange();
                });
            });
        }, 800);

        return () => {
            clearTimeout(handler);
        };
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
                <div>
                    <p className="text-sm text-green-600 font-medium">Envío gratuito</p>
                    <p className="text-sm">
                        Fecha de llegada.{' '}
                    </p>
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
    const [warehouses, setWarehouses] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [noCart, setNoCart] = useState(false);
    const [noLoggin, setNoLoggin] = useState(false);
    const [Subtotal, setSubtotal] = useState(0);
    const [Discount, setDiscount] = useState(0);
    const [Total, setTotal] = useState(0);
    const [DeliveryCost, setDeliveryCost] = useState(false);
    const [warehouse_id, setWarehouseId] = useWarehouseId();


    useEffect(() => {
        const fetchCart = async () => {
            try {
                const token = getCookie('token');
                if (typeof token === 'string') {
                    const response = await getCart(token) || null

                    const formattedCart = (response?.data ?? []).map((item: any) => ({
                        id: item.product_odoo_id,
                        name: item.name,
                        description: item.description,
                        token: token,
                        quantity: item.product_uom_qty,
                        price_unit: item.price_unit,
                        image: 'https://via.placeholder.com/150',
                        sale_order_line_id: item.sale_order_line_id,
                        product_odoo_id: item.product_odoo_id,
                    }));
                    setCartItems(formattedCart);
                } else {
                    console.error('Token is not a string');
                }
            } catch (error) {
                console.error(error);
            }
            subtotalUpdated();
        };
        fetchCart();
    }, []);

    const handleDeleteItem = (id: number) => {
        // Filtra los elementos eliminando el producto con el ID dado
        setCartItems((prevItems) => prevItems.filter((item) => item.sale_order_line_id !== id));
    };

    const verificar = async () => {
        console.log('Verificanco')
        try {

            // if (warehouse_id === 0) {
            //     alert('Selecciona una sucursal');
            //     return;
            // }

            setIsLoading(true);
            const token = getCookie('user');
            const token_t = getCookie('token');
            if (!token) {
                setNoLoggin(true)
            };
            if (typeof token === 'string' && typeof token_t === 'string') {
                const cart = await getCart(token_t)
                console.log('cart: ', cart)
                if (cart.data.length == 0) {
                    setNoCart(true)
                };
                // const locationData: LocationData = {
                //     warehouse_id: warehouse_id,
                //     lines: cart.data.map((item: any) => ({
                //         id: item.sale_order_line_id,
                //         product_odoo_id: item.product_odoo_id,
                //         quantity: item.product_uom_qty
                //     }))
                // };
                // const response = await checkExistencesByWarehouse(token, locationData);
                // const result = response.data.result;
                // const data = result?.data ?? [];
                // const notApproved = data.filter((item: any) => item.status !== "approved");
                // Validacion de productos en sucursal
                // if (notApproved.length > 0) {
                //     const products = notApproved.map((item: any) => item.name).join("\n");
                //     alert(`Productos no disponibles en sucursal seleccionada:\n${products}`);
                // } else {
                //     window.location.href = '/carrito/checkout';
                // }
                window.location.href = '/carrito/checkout';
            }
            setIsLoading(false);
        } catch (error) {
            console.error(error);
            setIsLoading(false);

        }
    }

    // obtener warehouses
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

    // console.log('cartItems: ', cartItems)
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
        };
        if (total < 999)
            setDeliveryCost(false)
        else
            setDeliveryCost(true)
    }

    // uno viene siendo la cantidad de productos
    // const subtotal = Array.isArray(cartItems) ? cartItems.reduce((acc, item) => item.quantity * item.price_unit * 1, 0) : 0;
    // const discount = 0;
    // const total = Subtotal - Discount;

    // const showId = async (odoo_id: number) => {
    //     setWarehouseId(odoo_id);
    // }

    return (
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3">
                        <h2 className="text-3xl font-bold mb-6">Bolsa de compra</h2>
                        {Array.isArray(cartItems) && cartItems.map((item, index) => (
                            <CartItem key={index} {...item} onDelete={handleDeleteItem} onQuantityChange={subtotalUpdated} />
                        ))}
                    </div>
                    <div className="lg-custom:w-1/3">
                        {/* <div className='bg-white p-6 rounded-lg shadow-sm border border-[#1581f4]'>
                            <h2 className='text-2xl font-bold mb-6'> Selecciona la sucursal </h2>
                            <select className='w-full border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm' value={warehouse_id} onChange={(e) => showId(Number(e.target.value))}>
                                {warehouses.map((warehouse, index) => (
                                    <option key={index} value={warehouse.odoo_id}>
                                        {warehouse.name}
                                    </option>
                                ))}
                            </select>
                        </div> */}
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
                            {/* <button className="w-full bg-black text-white py-4 rounded-full font-bold mb-4 hover:bg-gray-800 transition duration-300" onClick={verificar}>
                                Compra como invitado
                            </button>
                            {!isLoggin && (
                                <button className="w-full bg-black text-white py-4 rounded-full font-bold mb-4 hover:bg-gray-800 transition duration-300" onClick={() => router.push('/i')}>
                                    Compra como miembro
                                </button>
                            )} */}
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
            {/* {Finish && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">¡Gracias por tu compra!</h2>
                        <p className="text-gray-600 mb-6">
                            Tu folio es: <span className="font-mono font-semibold text-gray-800">{odooFolio}</span>
                        </p>
                        <button
                            onClick={close}
                            className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition transform text-white font-semibold py-2 px-6 rounded-full shadow-md"
                        >
                            Volver al inicio
                        </button>
                    </div>
                </div>
            )} */}
        </div>
    );
}