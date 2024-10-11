'use client'

import React, { useState, useEffect } from 'react';
import { ChevronDownIcon, EyeIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function AuthPage() {
    useEffect(() => {
        if (!localStorage.getItem('userEmail')) {
            window.location.href = '/i';
        }
    }, []);

    const [email, setEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [countdown, setCountdown] = useState(17);
    const [code, setCode] = useState('');
    const [first_name, setFirstName] = useState('');
    const [last_name, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [telephone, setTelephone] = useState('');
    const [street, setStreet] = useState('');
    const [number_street, setNumberStreet] = useState('');
    const [neighborhood, setNeighborhood] = useState('');
    const [zip_code, setZipCode] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) setEmail(storedEmail);
    }, []);

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (/^\d*$/.test(value)) {
            setCode(value);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userData = {
            first_name,
            last_name,
            password,
            telephone,
            code,
            email
        };

        try {
            const response = await fetch('http://localhost:3030/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            if (response.ok) {
                const responseData = await response.json();
                console.log('User created:', responseData);

                const addressData = {
                    street,
                    number_street,
                    neighborhood,
                    zip_code,
                    city,
                    state, 
                    user_id: responseData.user_id
                };

                const addressResponse = await fetch('http://localhost:3030/address', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(addressData)
                });

                if (addressResponse.ok){
                    const addressData = await addressResponse.json();
                    console.log('Address created:', addressData);
                    console.log('User created successfully');

                    window.location.href = '/i/login';
                } else {
                    console.error('Error creating address');
                }

            } else {
                console.error('Error creating user');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center space-x-4 mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width='200' height='24' />
                </div>

                <h1 className="text-2xl font-bold mb-4">Vamos a hacerte de las Pinturas Acuario del Norte S.A de C.V.</h1>

                <p className="mb-4">
                    Hemos enviado un código a<br />
                    {email ? email : '(correo)'} <Link href="/i"><span className="text-gray-500 underline cursor-pointer">Editar</span></Link>
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="relative mb-4">
                        <input
                            type="text"
                            placeholder="Código*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={code}
                            onChange={handleCodeChange}
                        />
                        <ArrowPathIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 cursor-pointer" />
                    </div>
                    <p className="text-sm text-gray-500 mb-4">Volver a enviar el código en {countdown} s</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Nombre*"
                            className="p-3 border border-gray-300 rounded"
                            value={first_name}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Apellidos*"
                            className="p-3 border border-gray-300 rounded"
                            value={last_name}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>

                    <div className="relative mb-2">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Contraseña*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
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
                        <input
                            type="phone"
                            placeholder="Teléfono*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={telephone}
                            onChange={(e) => setTelephone(e.target.value)}
                        />
                    </div>

                    {/**  Que diga Agrega tu direccion */}
                    <div className="flex items-center justify-between mb-4">
                        <h1>Agrega tu dirección</h1>
                    </div>

                    {/**  Agregar ubicacion, ej. calle, numero de calle, colonia y cp */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Calle*"
                            className="p-3 border border-gray-300 rounded"
                            value={street}
                            onChange={(e) => setStreet(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Número*"
                            className="p-3 border border-gray-300 rounded"
                            value={number_street}
                            onChange={(e) => setNumberStreet(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Colonia*"
                            className="p-3 border border-gray-300 rounded"
                            value={neighborhood}
                            onChange={(e) => setNeighborhood(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Código Postal*"
                            className="p-3 border border-gray-300 rounded"
                            value={zip_code}
                            onChange={(e) => setZipCode(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Ciudad*"
                            className="p-3 border border-gray-300 rounded"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Estado*"
                            className="p-3 border border-gray-300 rounded"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300">
                        Crear una cuenta
                    </button>
                </form>
            </div>
        </div>
    );
}