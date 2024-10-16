"use client"

import Navbar from "@/app/components/navbar/Navbar";
import { useEffect, useState } from 'react';


export default function PerfilPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(true);
    const [isAddressesOpen, setIsAddressesOpen] = useState(false);
    const [isOrdersOpen, setIsOrdersOpen] = useState(false);

    useEffect(() => {
        const verifyToken = async () => {
            const response = await fetch('http://localhost:3030/auth/verify-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: localStorage.getItem('token') }),
            });

            const result = await response.json();

            if (!result.success) {
                window.location.href = '/i';
            }
        };
        verifyToken();
    }, []);

    const menuItems = [
        { title: 'Mi información' },
        { title: 'Direcciones' },
        { title: 'Pedidos' },
    ];

    return (
        <>
            <Navbar />

            {/* Sidebar */}
            <div className={`
                fixed h-screen 
                ${isSidebarOpen ? 'w-64' : 'w-20'} 
                text-black 
                transition-all duration-300 ease-in-out
                flex flex-col
                shadow-xl
            `}>
                <div className="flex items-center justify-center h-20 border-b border-gray-800">
                    <h1 className={`text-xl text-center font-bold ${!isSidebarOpen && 'hidden'}`}>
                        Mi cuenta
                    </h1>
                </div>

                <nav className="flex-1 px-4 py-6">
                    <ul className="space-y-2">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <p
                                    className={`
                                        flex items-center p-3 
                                        rounded-lg
                                        transition-colors duration-200
                                        ${!isSidebarOpen && 'justify-center'}
                                    `}
                                >
                                    {isSidebarOpen && (
                                        <span className="ml-3 hover:cursor-pointer hover:text-blue-700">{item.title}</span>
                                    )}
                                </p>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Main Content */}
            <main className={`
                min-h-screen
                ${isSidebarOpen ? 'ml-64' : 'ml-20'}
                transition-all duration-300 ease-in-out
                p-6
            `}>
                {/* Aquí va el contenido de tu página */}
            </main>
        </>
    );
}