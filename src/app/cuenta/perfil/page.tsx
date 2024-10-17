"use client"

import Navbar from "@/app/components/navbar/Navbar";
import { useEffect, useState } from 'react';
import Direcciones from "./Direcciones";
import Pedidos from "./Pedidos";
import Perfil from "./Perfil";

export default function PerfilPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const [activeComponent, setActiveComponent] = useState('info'); // Nuevo estado para controlar qué componente mostrar

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1140); 
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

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
        { title: 'Mi información', id: 'info' },
        { title: 'Direcciones', id: 'direcciones' },
        { title: 'Pedidos', id: 'pedidos' },
    ];

    // Función para renderizar el componente activo
    const renderActiveComponent = () => {
        switch (activeComponent) {
            case 'info':
                return <Perfil />;
            case 'direcciones':
                return <Direcciones />;
            case 'pedidos':
                return <Pedidos />;
            default:
                return <Perfil />;
        }
    };

    return (
        <>
            <Navbar />

            {/* Sidebar */}
            <div className={`
                ${isMobile ? 'fixed bottom-0 w-full h-16' : 'fixed h-screen w-64'}
                text-black 
                transition-all duration-300 ease-in-out
                flex ${isMobile ? 'flex-row' : 'flex-col'}
                shadow-xl
                z-10
            `}>
                {!isMobile && (
                    <div className="flex items-center justify-center h-20 border-b border-gray-800">
                        <h1 className="text-xl text-center font-bold">
                            Mi cuenta
                        </h1>
                    </div>
                )}

                <nav className={`
                    flex-1 
                    ${isMobile ? 'px-2 py-2' : 'px-4 py-6'}
                `}>
                    <ul className={`
                        ${isMobile ? 'flex flex-row justify-around items-center' : 'space-y-2'}
                    `}>
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <p 
                                    className={`
                                        flex items-center 
                                        ${isMobile ? 'p-2' : 'p-3'}
                                        rounded-lg
                                        transition-colors duration-200
                                        hover:cursor-pointer hover:text-blue-700
                                        ${activeComponent === item.id ? 'text-blue-700 font-bold' : ''}
                                    `}
                                    onClick={() => setActiveComponent(item.id)}
                                >
                                    <span className="text-sm">{item.title}</span>
                                </p>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Main Content */}
            <main className={`
                min-h-screen
                ${isMobile ? 'mb-16' : 'ml-64'}
                transition-all duration-300 ease-in-out
                p-6
            `}>
                {renderActiveComponent()}
            </main>
        </>
    );
}