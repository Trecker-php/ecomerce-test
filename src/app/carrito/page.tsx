'use client'

import React, { useState } from 'react';
import { ExclamationCircleIcon, TrashIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { useEffect } from 'react';
import { getCart, deleteItemCart, getAllWarehouses, checkExistencesByWarehouse, createSaleOrderLineWeb, createSaleOrderWeb } from '../api/requests';
import { getCookie } from 'cookies-next';
import useWarehouseId  from '../cache/page';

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

const CartItem: React.FC<CartItemProps & { onDelete: (id: number) => void }> = ({ id, name, quantity, token, description, price_unit, image, sale_order_line_id, onDelete }) => {
    const [selectedQuantity, setSelectedQuantity] = useState<number>(0);
    const [modal, setModal] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
    const deleteItem = async () => {
        const token = getCookie('token');

        if (typeof token === 'string') {
            console.log('sale_order_line_id', sale_order_line_id);

            const deleteItem = await deleteItemCart(sale_order_line_id, token);

            if (deleteItem.success) {
                setModal({ message: 'Producto eliminado', isVisible: true });
                onDelete(sale_order_line_id);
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
            if (selectedQuantity !== quantity) {
                createSaleOrderWeb(token).then(() => {
                    createSaleOrderLineWeb(Number(id), name, price_unit, token, selectedQuantity).then(() => {
                        console.log('Cantidad actualizada:', selectedQuantity);
                    });
                });
            }
        }, 800); // 800ms después del último cambio

        return () => {
            clearTimeout(handler); // Cancela si vuelve a cambiar rápido
        };
    }, [selectedQuantity]); // Solo se ejecuta cuando cambia la cantidad

    return (
        <div className="flex items-start space-x-6 bg-white p-6 rounded-lg mb-6 shadow-sm border border-[#1581f4]">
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
                                        onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                                        min={1}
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
                    <span className="font-bold text-lg">${(price_unit * selectedQuantity).toLocaleString()}</span>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                    <button onClick={(e) => {e.currentTarget.blur(); deleteItem();}} className="flex items-center text-sm text-gray-600 hover:text-black">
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
    const [warehouse_id, setWarehouseId] = useWarehouseId();


    useEffect(() => {
        const fetchCart = async () => {
            try {
                const token = getCookie('token');
                if (typeof token === 'string') {
                    const response = await getCart(token); // Supongo que este método hace la petición a tu backend.

                    const formattedCart = response.data.map((item: any) => ({
                        id: item.product_odoo_id,
                        name: item.name,
                        description: item.description, // Aquí podrías usar un campo si existe o dejarlo vacío.
                        token: token,
                        quantity: item.product_uom_qty,
                        price_unit: item.price_unit,
                        image: 'https://via.placeholder.com/150', // Cambia esto según la lógica para obtener la imagen real.
                        sale_order_line_id: item.sale_order_line_id,
                        product_odoo_id: item.product_odoo_id,
                    }));
                    console.log('response: ', response);
                    setCartItems(formattedCart);
                } else {
                    console.error('Token is not a string');
                }
            } catch (error) {
                console.error(error);
            }
        };
        fetchCart();
    }, []);

    const handleDeleteItem = (id: number) => {
        // Filtra los elementos eliminando el producto con el ID dado
        setCartItems((prevItems) => prevItems.filter((item) => item.sale_order_line_id !== id));
    };


    const verificar = async () => {
        try {

            if (warehouse_id === 0) {
                alert('Selecciona una sucursal');
                return;
            }

            setIsLoading(true);
            const token = getCookie('user');
            if (typeof token === 'string') {
                const locationData: LocationData = {
                    warehouse_id: warehouse_id,
                    lines: cartItems.map((item) => ({
                        id: item.sale_order_line_id,
                        product_odoo_id: item.product_odoo_id,
                        quantity: 1
                    }))
                };
                
                const response = await checkExistencesByWarehouse(token, locationData);
                console.log(response);
                if (response.data.result.status === 'success') {
                    window.location.href = '/carrito/checkout';
                } else {
                    alert('No hay suficiente stock');
                }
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


        // uno viene siendo la cantidad de productos
        const subtotal = Array.isArray(cartItems) ? cartItems.reduce((acc, item) => acc + item.price_unit * 1, 0) : 0;
        const discount = 0;
        const total = subtotal - discount;

        const showId = async (odoo_id: number) => {
            setWarehouseId(odoo_id);
        }

        return (
            <div>
                <Navbar />
                <div className="container mx-auto px-4 py-8 min-h-screen">
                    <div className="flex flex-col lg-custom:flex-row gap-8">
                        <div className="lg-custom:w-2/3">
                            <h2 className="text-3xl font-bold mb-6">Bolsa de compra</h2>
                            {Array.isArray(cartItems) && cartItems.map((item, index) => (
                                <CartItem key={index} {...item} onDelete={handleDeleteItem} />
                            ))}
                        </div>
                        <div className="lg-custom:w-1/3">
                            <div className='bg-white p-6 rounded-lg shadow-sm border border-[#1581f4]'>
                                <h2 className='text-2xl font-bold mb-6'> Selecciona la sucursal </h2>
                                <select className='w-full border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm' value={warehouse_id} onChange={(e) => showId(Number(e.target.value))}>
                                    {warehouses.map((warehouse, index) => (
                                        <option key={index} value={warehouse.odoo_id}>
                                            {warehouse.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <br />
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#1581f4]">
                                <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Gastos de envío y gestión estimados</span>
                                        <span className="font-bold text-green-600">Gratis</span>
                                    </div>
                                    <div className="flex justify-between text-green-600">
                                        <span>Descuento total</span>
                                        <span>-${discount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                        <span>Total</span>
                                        <span>${total.toLocaleString()}</span>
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
            </div>
        );
    }