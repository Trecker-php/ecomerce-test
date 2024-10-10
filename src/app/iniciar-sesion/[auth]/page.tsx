'use client'

import React, { useState } from 'react';
import { ChevronDownIcon, EyeIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';


export default function AuthPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [countdown, setCountdown] = useState(17);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center space-x-4 mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width='200' height='24' />
                </div>

                <h1 className="text-2xl font-bold mb-4">Vamos a hacerte de las Pinturas Acuario del Norte S.A de C.V.</h1>

                <p className="mb-4">
                    Hemos enviado un código a<br />
                    (correo) <Link href="/iniciar-sesion"> <span className="text-gray-500 underline cursor-pointer">Editar</span></Link>
                </p>

                <div className="relative mb-4">
                    <input type="text" placeholder="Código*" className="w-full p-3 border border-gray-300 rounded pr-10" />
                    <ArrowPathIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 cursor-pointer" />
                </div>
                <p className="text-sm text-gray-500 mb-4">Volver a enviar el código en {countdown} s</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Nombre*" className="p-3 border border-gray-300 rounded" />
                    <input type="text" placeholder="Apellidos*" className="p-3 border border-gray-300 rounded" />
                </div>

                <div className="relative mb-2">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Contraseña*"
                        className="w-full p-3 border border-gray-300 rounded pr-10"
                    />
                    <EyeIcon
                        className="absolute w-6 h-6 right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                    />
                </div>
                <ul className="text-xs text-gray-500 mb-4">
                    <li>8 caracteres como mínimo</li>
                    <li>Letras mayúsculas, minúsculas y un número</li>
                </ul>

                <div className='relative mb-2'>
                    <input type="phone" placeholder="Teléfono*" className="w-full p-3 border border-gray-300 rounded pr-10" />
                </div>

                {/**  Agregar ubicacion, ej. calle, numero de calle, colonia y cp */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Calle*" className="p-3 border border-gray-300 rounded" />
                    <input type="text" placeholder="Número*" className="p-3 border border-gray-300 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Colonia*" className="p-3 border border-gray-300 rounded" />
                    <input type="text" placeholder="Código Postal*" className="p-3 border border-gray-300 rounded" />
                </div>
                
                <button className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300">
                    Crear una cuenta
                </button>
            </div>
        </div>
    );
}