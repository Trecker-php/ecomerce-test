import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@heroicons/react/24/outline";
import NavLinks from "./NavLinks";
import Link from "next/link";
import { useState, useEffect } from "react";
import { verifyToken } from "@/app/api/requests";
import { deleteCookie } from "cookies-next";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("");
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            verifyToken(token).then((response) => {
                if (response.success) {
                    setIsLoggedIn(true);
                    setUserName(response.data.user.username);
                }
            });
        } else {
            setIsLoggedIn(false);            
        }
    }, []);

    const closeSession = async () => {
        setIsLoading(true);
        
        const response = await fetch("http://localhost:3030/auth/logout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token: localStorage.getItem("token") }),
        });

        const result = await response.json();

        if (result.success) {
            localStorage.removeItem("token");
            deleteCookie("token");
            deleteCookie("user");
            window.location.href = "/";
        }
    };

    const AccountMenu = () => (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
            <Link href="/cuenta/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Perfil</Link>
            {/* <Link href="/cuenta/pedidos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Pedidos</Link>
            <Link href="/cuenta/favoritos" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Favoritos</Link>
            <Link href="/cuenta/bandeja" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Bandeja de entrada</Link>
            <Link href="/cuenta/experiencias" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Experiencias</Link>
            <Link href="/cuenta/configuracion" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Configuración de la cuenta</Link> */}
            <button onClick={closeSession} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-[#4d8ecf]">Cerrar sesión</button>
        </div>
    );

    return (
        <nav className="bg-[#ffffff]">
            <div className="flex justify-between items-center top-0 z-30 w-full py-3">
                <div className="flex justify-between items-center mx-auto w-5/6">
                    <div className="flex justify-between items-center w-full gap-16">
                        <Link href="/">
                            <img src="/assets/logo-oficial-pinturas-acuario.png" alt="logo" width="120" height="24" />                            
                        </Link>
                        <div className="hidden lg-custom:flex w-full justify-between items-center">
                            <div className="flex justify-between items-center gap-8">
                                <Link className="transition duration-500 font-bold hover:text-[#e0024d] text-[#035db8]" href="/">
                                    Inicio
                                </Link>
                                <NavLinks />
                                <Link className="transition duration-500 font-bold hover:text-[#e0024d] text-[#035db8]" href="/p/promociones">
                                    Ofertas
                                </Link>
                                <Link className="transition duration-500 font-bold hover:text-[#e0024d] text-[#035db8]" href="/ubicaciones">
                                    Ubicaciones
                                </Link>
                            </div>

                            <div className="flex justify-between items-center gap-3 p-2 rounded-md">
                                <input
                                    type="text"
                                    placeholder="Buscar"
                                    className="rounded-md w-20 bg-[#fff]"
                                    id="search-input"
                                />
                                <MagnifyingGlassIcon
                                    className="w-6 h-6 cursor-pointer text-[#035db8]"
                                    onClick={() => document.getElementById("search-input")?.focus()}
                                />
                                {isLoggedIn ? (
                                    <div className="relative">
                                        <button                                             
                                            onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                                            className="flex items-center gap-1 transition duration-500 hover:text-[#e0024d] text-[#035db8]"
                                        >
                                            <UserIcon className="w-6 h-6 text-[#035db8]" />
                                            <span>Hola, {userName}</span>
                                        </button>
                                        {isAccountMenuOpen && <AccountMenu />}
                                    </div>
                                ) : (
                                    <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/i">
                                        <p>Iniciar sesión</p>
                                    </Link>
                                )}
                                <Link href="/carrito">
                                    <ShoppingCartIcon className="w-6 h-6 text-[#035db8]" />
                                </Link>
                            </div>
                        </div>

                        <div className="lg-custom:hidden flex items-center">
                            <div className="flex justify-between items-center gap-3">
                                {isLoggedIn ? (
                                    <div className="relative">
                                        <button 
                                            onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                                            className="flex items-center gap-1 transition duration-500 text-[#035db8] hover:text-[#e0024d]"
                                        >
                                            <UserIcon className="w-6 h-6 text-[#035db8]" />
                                            <span>Hola, {userName}</span>
                                        </button>
                                        {isAccountMenuOpen && <AccountMenu />}
                                    </div>
                                ) : (
                                    <Link className="transition duration-500 hover:text-[#e0024d] text-[#035db8]" href="/i">
                                        <p>Iniciar sesión</p>
                                    </Link>
                                )}
                                <Link href="/carrito">
                                    <ShoppingCartIcon className="w-6 h-6 text-[#035db8]" />
                                </Link>
                                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                    {isMenuOpen ? <XMarkIcon className="w-6 h-6 text-[#035db8]" /> : <Bars3Icon className="w-6 h-6 text-[#035db8]" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="lg-custom:hidden">
                    <div className="flex flex-col items-center gap-4 py-4">
                        <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/">
                            Inicio
                        </Link>
                        <NavLinks />
                        <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/ubicaciones">
                            Ubicaciones
                        </Link>
                        <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/p/promociones">
                            Ofertas
                        </Link>
                        <div className="flex items-center gap-4 text-[#035db8] hover:text-[#e0024d]">
                            <input
                                type="text"
                                placeholder="Buscar"
                                className="rounded-md w-20"
                                id="search-input-mobile"
                            />
                            <MagnifyingGlassIcon
                                className="w-6 h-6 cursor-pointer 
                                font-bold
                                text-[#035db8]"
                                onClick={() => document.getElementById("search-input-mobile")?.focus()}
                            />
                        </div>
                    </div>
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