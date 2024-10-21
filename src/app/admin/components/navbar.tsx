import React, { useState } from 'react';
import { MinusIcon, HomeIcon, TagIcon, UserIcon, ChartBarIcon, CogIcon } from '@heroicons/react/24/outline';
import { LockClosedIcon } from '@heroicons/react/24/solid';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleMenu = () => {
        setIsOpen(!isOpen);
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
                    <a href="/admin/logout" className="text-white flex items-center">
                        <LockClosedIcon className="h-5 w-5 mr-1" />
                        Logout
                    </a>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden">
                    <a href="/admin" className="text-white flex items-center p-2">
                        <HomeIcon className="h-5 w-5 mr-1" />
                        Productos
                    </a>
                    <a href="/admin" className="text-white flex items-center p-2">
                        <TagIcon className="h-5 w-5 mr-1" />
                        Promociones
                    </a>
                    <a href="/admin" className="text-white flex items-center p-2">
                        <UserIcon className="h-5 w-5 mr-1" />
                        Usuarios
                    </a>
                    <a href="/admin" className="text-white flex items-center p-2">
                        <ChartBarIcon className="h-5 w-5 mr-1" />
                        Reportes
                    </a>
                    <a href="/admin" className="text-white flex items-center p-2">
                        <CogIcon className="h-5 w-5 mr-1" />
                        Configuración
                    </a>
                    <a href="/admin" className="text-white flex items-center">
                        <LockClosedIcon className="h-5 w-5 mr-1" />
                        Logout
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
