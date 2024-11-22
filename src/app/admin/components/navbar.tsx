import React, { useEffect, useState } from 'react';
import { MinusIcon, HomeIcon, TagIcon, UserIcon, ChartBarIcon, CogIcon } from '@heroicons/react/24/outline';
import { LockClosedIcon } from '@heroicons/react/24/solid';
import { deleteCookie } from 'cookies-next';
import { logout, verifyToken } from '@/app/api/requests';


const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            verifyToken(token).then((response) => {
                if (!response.success) {
                    localStorage.removeItem("token");
                    deleteCookie("token");
                    window.location.href = "/";
                }
            });
        } else {
            window.location.href = "/";
        }
    }, []);

    const handleMenu = () => {
        setIsOpen(!isOpen);
    };

    const logoutUser = async () => {
        setIsLoading(true);
        
        const token = localStorage.getItem("token");

        if (token) {
            const response = await logout(token);            

            if (response.success) {
                localStorage.removeItem("token");
                deleteCookie("token");
                window.location.href = "/";
            }
        } else {
            setIsLoading(false);
            console.error("Token is null");
        }
    };

    return (
        <nav className="bg-gray-800 p-4">
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center">
                    <button
                        className="text-white focus:outline-none"
                        onClick={handleMenu}
                    >
                        <MinusIcon className="h-6 w-6" />
                    </button>
                    <span className="text-white text-xl ml-2">Admin Panel</span>
                </div>
                <div className="hidden md:flex space-x-4">
                    <a href="/admin/productos" className="text-white flex items-center">
                        <HomeIcon className="h-5 w-5 mr-1" />
                        Productos
                    </a>
                    <a href="/admin/promociones" className="text-white flex items-center">
                        <TagIcon className="h-5 w-5 mr-1" />
                        Promociones
                    </a>
                    <a href="/admin/usuarios" className="text-white flex items-center">
                        <UserIcon className="h-5 w-5 mr-1" />
                        Usuarios
                    </a>
                    <a href="/admin/reportes" className="text-white flex items-center">
                        <ChartBarIcon className="h-5 w-5 mr-1" />
                        Reportes
                    </a>
                    <a href="/admin/configuracion" className="text-white flex items-center">
                        <CogIcon className="h-5 w-5 mr-1" />
                        Configuración
                    </a>
                    <button onClick={logoutUser} className="text-white flex items-center">
                        <LockClosedIcon className="h-5 w-5 mr-1" />
                        Logout
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden">
                    <a href="/admin/productos" className="text-white flex items-center p-2">
                        <HomeIcon className="h-5 w-5 mr-1" />
                        Productos
                    </a>
                    <a href="/admin/promociones" className="text-white flex items-center p-2">
                        <TagIcon className="h-5 w-5 mr-1" />
                        Promociones
                    </a>
                    <a href="/admin/usuarios" className="text-white flex items-center p-2">
                        <UserIcon className="h-5 w-5 mr-1" />
                        Usuarios
                    </a>
                    <a href="/admin/reportes" className="text-white flex items-center p-2">
                        <ChartBarIcon className="h-5 w-5 mr-1" />
                        Reportes
                    </a>
                    <a href="/admin/configuracion" className="text-white flex items-center p-2">
                        <CogIcon className="h-5 w-5 mr-1" />
                        Configuración
                    </a>
                    <button onClick={logoutUser} className="text-white flex items-center">
                        <LockClosedIcon className="h-5 w-5 mr-1" />
                        Logout
                    </button>
                </div>
            )}
             {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
