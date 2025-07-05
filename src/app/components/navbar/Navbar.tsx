import { Bars3Icon, ChevronDoubleLeftIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@heroicons/react/24/outline";
import NavLinks from "./NavLinks";
import NavLinksMobile from "./NavLinksMobile";
import Link from "next/link";
import { useState, useEffect } from "react";
import { verifyToken, getCart } from "@/app/api/requests";
import { deleteCookie } from "cookies-next";
import { SearchBar } from "./SearchBar"

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("");
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [heading, setHeading] = useState("");
    const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});
    const [returnNav, setReturnNav] = useState(false);
    const [openSearch, setIsOpenSearch] = useState(false);
    const token = localStorage.getItem("token");
    const [count, setCount] = useState(0);

    const cartLength = async () => {
        if (token) {
            const cartItems = await getCart(token || '');
            setCount(cartItems.data.reduce((total: number, item: any) => total + item.product_uom_qty, 0))
        } else {
            const lista: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            setCount(lista.reduce((total: number, item: any) => total + item.quantity, 0))
        }
    };

    useEffect(() => { if (token) cartLength() }, [localStorage.getItem("counter")]);
    useEffect(() => { if (!token) cartLength() }, [localStorage.getItem("listDic")]);

    useEffect(() => {
        cartLength();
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

    const handleRegresar = () => {
        setTimeout(() => {
            setHeading('')
            setReturnNav(false)
            setOpenSubMenus({})
        }, 1)
    }

    const Reset = () => {
        setReturnNav(false)
        setIsMenuOpen(!isMenuOpen)
    }
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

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
                            <img src="/assets/logo-oficial-pinturas-acuario.png" alt="logo" width="113" height="24" />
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
                                <div className="flex items-center  w-full bg-slate-50 border border-opacity-1 rounded-xl px-4 py-2 shadow-sm"
                                    onClick={() => { setIsOpenSearch(true); }}>
                                    <MagnifyingGlassIcon
                                        className="search-icon w-6 h-6 cursor-pointer font-boldtext-[#035db8]" />
                                    <input type="text"
                                        placeholder="Buscar"
                                        className="w-full  bg-transparent outline-none font-bold"
                                    />
                                    <SearchBar openSearch={openSearch} setIsOpenSearch={setIsOpenSearch}></SearchBar>
                                </div>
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
                                        <UserIcon className="w-6 h-6 text-gray-400" />
                                    </Link>
                                )}
                                <Link href="/carrito" className="relative">
                                    <ShoppingCartIcon className="w-6 h-6 text-[#035db8]" />
                                    {count > 0 && (
                                        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {count}
                                        </span>
                                    )}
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
                                <Link href="/carrito" className="relative">
                                    <ShoppingCartIcon className="w-6 h-6 text-[#035db8]" />
                                </Link>
                                <button className="w-9 h-9 " onClick={() => setIsOpenSearch(!openSearch)}>
                                    <MagnifyingGlassIcon className=" text-[#035db8] " />
                                </button>
                                <button onClick={() => Reset()}>
                                    {isMenuOpen ? <XMarkIcon className="w-6 h-6 text-[#035db8]" /> : <Bars3Icon className="w-6 h-6 text-[#035db8]" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <>
                    <div
                        className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    ></div>
                    <div
                        className={`fixed top-0 right-0 h-full w-64 bg-white z-40 transition-transform duration-300 ease-in-out
                ${isMenuOpen ? "translate-x-0" : "translate-x-100"} flex flex-col items-center justify-center shadow-lg  overflow-y-auto `}>
                        <div className='fixed top-0 right-0 flex justify-between items-center px-6  mt-6 w-full'>
                            <button className={`${heading ? "pacity-100" : "opacity-0"}`}
                                onClick={() => setReturnNav(!returnNav)}>
                                <ChevronLeftIcon className="w-6 h-6" />
                            </button>
                            <button onClick={() => { setIsMenuOpen(false); handleRegresar(); }}>X</button>
                        </div>
                        <div className="flex flex-col items-center gap-4 py-4">
                            <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/">
                                Inicio
                            </Link>
                            <NavLinksMobile heading={heading}
                                setHeading={setHeading}
                                regresar={returnNav}
                                handleRegresar={handleRegresar}
                                openSubMenus={openSubMenus}
                                setOpenSubMenus={setOpenSubMenus}
                            ></NavLinksMobile>
                            <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/ubicaciones">
                                Ubicaciones
                            </Link>
                            <Link className="transition duration-500 hover:text-[#e0024d] font-bold text-[#035db8]" href="/p/promociones">
                                Ofertas
                            </Link>
                        </div>
                    </div>
                </>
            )}
            {openSearch && (
                <>
                    <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                    ></div>
                    <SearchBar openSearch={openSearch} setIsOpenSearch={setIsOpenSearch}></SearchBar>
                </>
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