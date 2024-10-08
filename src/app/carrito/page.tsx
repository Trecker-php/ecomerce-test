'use client'

import Link from "next/link";
import Navbar from "../components/navbar/Navbar";

export default function CarritoPage() {
    return (
        <>
        <Navbar />
        <div className="flex flex-col items-center min-h-screen p-4">
            <div className="w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">
                    Carrito de compras
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-4">
                        <img src="/assets/pintura-1.jpg" alt="Pintura 1" width='100' height='100' />
                        <div>
                            <h3 className="font-bold">Pintura 1</h3>
                            <p className="text-gray-500">Descripción de la pintura 1</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src="/assets/pintura-2.jpg" alt="Pintura 2" width='100' height='100' />
                        <div>
                            <h3 className="font-bold">Pintura 2</h3>
                            <p className="text-gray-500">Descripción de la pintura 2</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <span>Total</span>
                    <span>$ 1,000.00</span>
                </div>

                <button className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300 mb-4">
                    Pagar
                </button>

                <Link href="/">
                    <button className="w-full bg-gray-300 text-black py-3 rounded font-bold hover:bg-gray-400 transition duration-300">
                        Volver
                    </button>
                </Link>
            </div>
        </div>
        </>
    );
}