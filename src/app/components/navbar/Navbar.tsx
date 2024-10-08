import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { MagnifyingGlassIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import NavLinks from "./NavLinks";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const flexBetween = "flex justify-between items-center";

    return (
        <nav>
            <div className={`${flexBetween} top-0 z-30 w-full py-3`}>
                <div className={`${flexBetween} mx-auto w-5/6`}>
                    <div className={`${flexBetween} w-full gap-16`}>
                        <Link href="/">
                            <img src="/assets/logo-acuario.png" alt="logo" width='113' height='24' />
                        </Link>
                        {/* Modificamos el punto de quiebre a lg-custom */}
                        <div className="hidden lg-custom:flex w-full justify-between items-center">
                            <div className={`${flexBetween} gap-8`}>
                                <Link className="transition duration-500 hover:text-primary-300" href="/">
                                    Inicio
                                </Link>
                                <NavLinks />
                                <Link className="transition duration-500 hover:text-primary-300" href="/p/promociones">
                                    Promociones
                                </Link>
                                {/* <Link className="transition duration-500 hover:text-primary-300" href="/tutoriales">
                                    Tutoriales
                                </Link> */}
                                <Link className="transition duration-500 hover:text-primary-300" href="/ubicaciones">
                                    Ubicaciones
                                </Link>
                            </div>

                            <div className={`${flexBetween} gap-3`}>
                                <input
                                    type="text"
                                    placeholder="Buscar"
                                    className="bg-gray-20 rounded-md w-20"
                                    id="search-input"
                                />
                                <MagnifyingGlassIcon
                                    className="w-6 h-6 cursor-pointer"
                                    onClick={() => document.getElementById('search-input')?.focus()}
                                />
                                <Link className="transition duration-500 hover:text-primary-300" href="/iniciar-sesion"> <p> Iniciar sesión  </p> </Link>
                                <Link href="/carrito">
                                    <ShoppingCartIcon className="w-6 h-6" />
                                </Link>
                            </div>
                        </div>

                        {/* Botón de menú para pantallas menores a 1140px */}
                        <div className="lg-custom:hidden flex items-center">
                            <div className={`${flexBetween} gap-3`}>
                                <Link className="transition duration-500 hover:text-primary-300" href="/iniciar-sesion"> <p> Iniciar sesión  </p> </Link>
                                <Link href="/carrito">
                                    <ShoppingCartIcon className="w-6 h-6" />
                                </Link>

                                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                    {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="lg-custom:hidden">
                    <div className="flex flex-col items-center gap-4 py-4">
                        <Link className="transition duration-500 hover:text-primary-300" href="/">
                            Inicio
                        </Link>
                        <NavLinks />
                        <Link className="transition duration-500 hover:text-primary-300" href="/tutoriales">
                            Tutoriales
                        </Link>
                        <Link className="transition duration-500 hover:text-primary-300" href="/ubicaciones">
                            Ubicaciones
                        </Link>
                        <Link className="transition duration-500 hover:text-primary-300" href="/p/promociones">
                            Promociones
                        </Link>
                        <div className="flex items-center gap-4">
                            <input
                                type="text"
                                placeholder="Buscar"
                                className="bg-gray-20 rounded-md w-20"
                                id="search-input"
                            />
                            <MagnifyingGlassIcon
                                className="w-6 h-6 cursor-pointer"
                                onClick={() => document.getElementById('search-input')?.focus()}
                            />
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
