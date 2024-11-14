import React from 'react';
import { TruckIcon, ShoppingBagIcon, ChatBubbleBottomCenterIcon, ChevronRightIcon, MapIcon, MapPinIcon } from '@heroicons/react/24/outline';


const Checkout = () => {
    return (
        <div className="flex flex-col h-screen">
            <header className="bg-white py-4 px-6 flex justify-between items-center shadow-md">
                <img src="/assets/logo-checkoutt.png" alt="Nike" className="w-11" />
                <p className="text-sm font-medium">871-000-0000</p>
                <div className="flex items-center space-x-4">
                    <ChatBubbleBottomCenterIcon className="w-6 h-6" />
                    <ShoppingBagIcon className="w-6 h-6" />
                </div>
            </header>

            <main className="flex-1 px-6 py-8">
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h1 className="text-xl font-bold mb-4">¿Cómo te gustaría recibir tu pedido?</h1>
                        <div className="space-y-4">
                            <button className="bg-[#fff] border border-[#000] px-4 py-3 rounded-md w-full flex items-center justify-between">
                                <TruckIcon className='w-5 h-5' />
                                <span>Entrega en domicilio</span>
                                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                            </button>
                            <button className="bg-[#fff] border border-[#000] px-4 py-3 rounded-md w-full flex items-center justify-between">
                                <MapPinIcon className='w-5 h-5' />
                                <span>Recoger en puntos de recolección</span>
                                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                            </button>

                            <div className="bg-[#fff] border border-gray-300 rounded-lg p-4 mt-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-lg font-semibold">Datos de entrega</h2>
                                    <button className="text-blue-600 hover:underline">Editar</button>
                                </div>
                                <p>Nombre</p>
                                <p>Direccion</p>
                                <p>correo</p>
                                <p>numero</p>
                            </div>

                            <div className="bg-[#fff] border border-gray-300 rounded-lg p-4 mt-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-lg font-semibold">Datos de facturación</h2>
                                    <button className="text-blue-600 hover:underline">Editar</button>
                                </div>
                                <p>Nombre</p>
                                <p>Direccion</p>
                                <p>correo</p>
                                <p>numero</p>
                            </div>

                            <hr className="my-4" />
                            <div>
                                <h1 className="text-xl font-semibold mb-4">Datos de envío</h1>
                                <p>Envío gratuito</p>
                                <p>Llega: Fecha</p>
                            </div>

                            <hr className="my-4" />

                            {/* Sección de pago */}
                            <div>
                                <h1 className="text-xl font-semibold mb-4">Pago</h1>
                                
                                <h2 className="text-lg font-medium mb-2">¿Tienes una orden de compra?</h2>
                                <input
                                    type="text"
                                    placeholder="Orden de compra"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />


                                <h2 className="text-lg font-medium mb-2">¿Tienes un código promocional?</h2>
                                <input
                                    type="text"
                                    placeholder="Promoción"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />

                                <h2 className="text-lg font-medium mb-4">Forma de pago</h2>
                                <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded mb-4">
                                    Tarjeta de crédito
                                </button>

                                <h3 className="text-lg font-medium mb-2">Ingresa tus datos de pago:</h3>
                                <input
                                    type="text"
                                    placeholder="Nombre"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Número de tarjeta"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="MM/AA"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="CVC"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />

                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded">
                                    Realizar pedido
                                </button>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h1 className="text-xl font-bold mb-4">Resumen del pedido</h1>
                        <div className="bg-[#fff] p-4 rounded-md">
                            <div className="flex justify-between items-center mb-2">
                                <span>Subtotal</span>
                                <span>$4,558.00</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span>Entrega/Envío</span>
                                <span>Gratis</span>
                            </div>
                            <hr />
                            <div className="flex justify-between items-center font-bold text-lg">
                                <span>Total</span>
                                <span>$4,558.00</span>
                            </div>
                            <div className="mt-4">
                                <hr />
                                <p>Llega el mar 19 de nov</p>
                                <div className="flex items-center space-x-2 mt-2">
                                    <img src="/assets/product.png" alt="Product" className="w-16 h-16" />
                                    <div>
                                        <p className="font-medium">Pintura</p>
                                        <p className="text-gray-500 text-sm">Cant. 1, $2,559</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="bg-black text-white px-6 py-3 rounded-md mt-4 w-full">
                            Editar
                        </button>
                    </div>
                </div>
            </main>

            <footer className="bg-[#fff] py-4 px-6 flex justify-between items-center">
                {/* Add any additional footer content here */}
            </footer>
        </div>
    );
};

export default Checkout;