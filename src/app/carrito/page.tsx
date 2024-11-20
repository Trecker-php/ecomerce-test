'use client'

import React, { useState } from 'react';
import { ExclamationCircleIcon, HeartIcon, TrashIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { useEffect } from 'react';
import { getCart } from '../api/requests';
import { getCookie } from 'cookies-next';
import { deleteItemCart } from '../api/requests';

interface CartItemProps {
    name: string;
    description: string;
    // color: string;
    // quantity: number;
    price_unit: number;
    image: string;    
    sale_order_line_id: number;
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
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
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


const CartItem: React.FC<CartItemProps> = ({ name, description, price_unit, image, sale_order_line_id }) => {
    const [selectedQuantity, setSelectedQuantity] = useState(1); 

    const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newQuantity = parseInt(e.target.value);
        setSelectedQuantity(newQuantity);
    };

    const deleteItem = () => {
        const token = getCookie('token');
        if (typeof token === 'string') {
            deleteItemCart(sale_order_line_id, token).then((data) => {
                Modal({ message: 'Producto eliminado', onClose: () => window.location.reload() });
            });
        } else {
            Modal({ message: 'Token is not a string', onClose: () => {} });
        }
    };


    return (
        <div className="flex items-start space-x-6 bg-white p-6 rounded-lg mb-6 shadow-sm border border-[#1581f4]">
            <img src={image} alt={name} className="w-32 h-32 object-cover rounded-md" />
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg mb-1">{name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{description}</p>
                        {/* <p className="text-sm text-gray-600 mb-2">{color}</p> */}
                        <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm">Cantidad</span>
                                <div className="relative">
                                    <select
                                        className="appearance-none bg-gray-100 border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm"
                                        value={selectedQuantity}
                                        onChange={handleQuantityChange}
                                    >
                                        {Array.from({ length: Math.min(1, 10) }, (_, i) => (
                                            <option key={i + 1} value={i + 1}>
                                                {i + 1}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <span className="font-bold text-lg">${(price_unit * selectedQuantity).toLocaleString()}</span>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                    <button onClick={deleteItem} className="flex items-center text-sm text-gray-600 hover:text-black">
                        <TrashIcon className="w-5 h-5 mr-1" />
                        Eliminar
                    </button>
                </div>
                <div>
                    <p className="text-sm text-green-600 font-medium">Envío gratuito</p>
                    <p className="text-sm">
                        Llega el miercoles 16 de oct{' '}
                        <span className="underline cursor-pointer text-blue-600 hover:text-blue-800">Editar ubicación</span>
                    </p>
                </div>
                {1 < 5 && (
                    <div className="bg-yellow-50 p-4 rounded-lg flex items-center mt-4 border border-yellow-200">
                        <ExclamationCircleIcon className="w-6 h-6 mr-3 text-yellow-600" />
                        <p className="text-sm text-yellow-800">Solo quedan algunos productos. Haz tu pedido pronto.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default function ShoppingCart() {
    // const initialCartItems = [
    //     {
    //         name: 'Pintura Verde Industrial',
    //         description: 'Pintura resistente para uso industrial',
    //         color: 'Verde',
    //         quantity: 1,
    //         price: 150.00,
    //         image: 'https://via.placeholder.com/150'
    //     },
    //     {
    //         name: 'Pintura Roja para Exterior',
    //         description: 'Pintura duradera para exteriores',
    //         color: 'Rojo',
    //         quantity: 1,
    //         price: 200.00,
    //         image: 'https://via.placeholder.com/150'
    //     },
    //     {
    //         name: 'Pintura Azul Marino',
    //         description: 'Pintura de alta calidad para interiores',
    //         color: 'Azul Marino',
    //         quantity: 1,
    //         price: 180.00,
    //         image: 'https://via.placeholder.com/150'
    //     },
    //     {
    //         name: 'Pintura Blanca Mate',
    //         description: 'Pintura blanca con acabado mate',
    //         color: 'Blanco',
    //         quantity: 1,
    //         price: 120.00,
    //         image: 'https://via.placeholder.com/150'
    //     },
    //     {
    //         name: 'Pintura Amarilla Brillante',
    //         description: 'Pintura brillante para detalles',
    //         color: 'Amarillo',
    //         quantity: 1,
    //         price: 90.00,
    //         image: 'https://via.placeholder.com/150'
    //     }
    // ];

    const [cartItems, setCartItems] = useState<CartItemProps[]>([]);

    useEffect(() => {
    const fetchCart = async () => {
        try {
            const token = getCookie('token');
            if (typeof token === 'string') {
                const response = await getCart(token); // Supongo que este método hace la petición a tu backend.
                const formattedCart = response.data.map((item: any) => ({
                    name: item.name,
                    description: '', // Aquí podrías usar un campo si existe o dejarlo vacío.
                    price_unit: item.price_unit,
                    image: 'https://via.placeholder.com/150', // Cambia esto según la lógica para obtener la imagen real.
                }));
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


    const handleQuantityChange = (name: string, quantity: number) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.name === name ? { ...item, quantity } : item
            )
        );
    };

    // uno viene siendo la cantidad de productos
    const subtotal = Array.isArray(cartItems) ? cartItems.reduce((acc, item) => acc + item.price_unit * 1, 0) : 0;
    const discount = 0;
    const total = subtotal - discount;

    return (
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3">
                        <h2 className="text-3xl font-bold mb-6">Bolsa de compra</h2>
                        {Array.isArray(cartItems) && cartItems.map((item, index) => (
                            <CartItem key={index} {...item} />
                        ))}
                    </div>
                    <div className="lg-custom:w-1/3">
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
                            <button className="w-full bg-black text-white py-4 rounded-full font-bold mb-4 hover:bg-gray-800 transition duration-300">
                                Comprar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}