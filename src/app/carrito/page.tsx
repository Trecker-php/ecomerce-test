'use client'

import React, { useState } from 'react';
import { ExclamationCircleIcon, HeartIcon, TrashIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/navbar/Navbar';
import { useEffect } from 'react';

interface CartItemProps {
    name: string;
    description: string;
    color: string;
    quantity: number;
    price: number;
    image: string;
}


const CartItem: React.FC<CartItemProps> = ({ name, description, color, quantity, price, image }) => {
    const [selectedQuantity, setSelectedQuantity] = useState(1); 

    const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newQuantity = parseInt(e.target.value);
        setSelectedQuantity(newQuantity);
    };


    return (
        <div className="flex items-start space-x-6 bg-white p-6 rounded-lg mb-6 shadow-sm border border-[#1581f4]">
            <img src={image} alt={name} className="w-32 h-32 object-cover rounded-md" />
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg mb-1">{name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{description}</p>
                        <p className="text-sm text-gray-600 mb-2">{color}</p>
                        <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm">Cantidad</span>
                                <div className="relative">
                                    <select
                                        className="appearance-none bg-gray-100 border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm"
                                        value={selectedQuantity}
                                        onChange={handleQuantityChange}
                                    >
                                        {Array.from({ length: Math.min(quantity, 10) }, (_, i) => (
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
                    <span className="font-bold text-lg">${(price * selectedQuantity).toLocaleString()}</span>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                    <button className="flex items-center text-sm text-gray-600 hover:text-black">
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
                {quantity < 5 && (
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
    const initialCartItems = [
        {
            name: 'Pintura Verde Industrial',
            description: 'Pintura resistente para uso industrial',
            color: 'Verde',
            quantity: 1,
            price: 150.00,
            image: 'https://via.placeholder.com/150'
        },
        {
            name: 'Pintura Roja para Exterior',
            description: 'Pintura duradera para exteriores',
            color: 'Rojo',
            quantity: 1,
            price: 200.00,
            image: 'https://via.placeholder.com/150'
        },
        {
            name: 'Pintura Azul Marino',
            description: 'Pintura de alta calidad para interiores',
            color: 'Azul Marino',
            quantity: 1,
            price: 180.00,
            image: 'https://via.placeholder.com/150'
        },
        {
            name: 'Pintura Blanca Mate',
            description: 'Pintura blanca con acabado mate',
            color: 'Blanco',
            quantity: 1,
            price: 120.00,
            image: 'https://via.placeholder.com/150'
        },
        {
            name: 'Pintura Amarilla Brillante',
            description: 'Pintura brillante para detalles',
            color: 'Amarillo',
            quantity: 1,
            price: 90.00,
            image: 'https://via.placeholder.com/150'
        }
    ];

    const [cartItems, setCartItems] = useState(initialCartItems);

    // useEffect(() => {
    //     const verifyToken = async () => {
    //         const response = await fetch('http://localhost:3030/auth/verify-token', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({ token: localStorage.getItem('token') }),
    //         });

    //         const result = await response.json();

    //         if (!result.success) {
    //             window.location.href = '/i';
    //         }
    //     };
    //     verifyToken();
    // }, []);

    const handleQuantityChange = (name: string, quantity: number) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.name === name ? { ...item, quantity } : item
            )
        );
    };

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discount = 20;
    const total = subtotal - discount;

    return (
        <div>
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3">
                        <h2 className="text-3xl font-bold mb-6">Bolsa de compra</h2>
                        {cartItems.map((item, index) => (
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