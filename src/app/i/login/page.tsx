'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { EyeIcon } from '@heroicons/react/24/solid';
import { setCookie } from 'cookies-next';

export default function LoginPage() {

    interface AlertModalProps {
        isOpen: boolean;
        onClose: () => void;
        message: string;
    }

    const AlertModal: React.FC<AlertModalProps> = ({ isOpen, onClose, message }) => {
        if (!isOpen) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Alerta</h2>
                    <p className="mb-6">{message}</p>
                    <button
                        onClick={onClose}
                        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                    >
                        OK
                    </button>
                </div>
            </div>
        );
    };


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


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

            if (result.success) {
                window.location.href = '/';
            }

        };
        verifyToken();

        const storedEmail = localStorage.getItem('userEmail');
        if (!storedEmail) {
            window.location.href = '/i';
        } else {
            setEmail(storedEmail);
        }
    }, []);

    const handleSubmitEmail = async () => {
        const response = await fetch('http://localhost:3030/verification-code/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const email = localStorage.getItem('userEmail');
        if (!email) return;

        const response = await fetch('http://localhost:3030/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const result = await response.json();
        console.log(result);

        if (result.success) {
            localStorage.removeItem('userEmail');
            localStorage.setItem('token', result.data.acces_token);
            setCookie('token', result.data.acces_token);
            if (result.data.user.role === 'admin') {
                window.location.href = '/admin';
            } else if (result.data.user.role === 'user') {
                window.location.href = '/';
            } else if (result.data.user.role === 'officer') {
                window.location.href = '/officer';
            } else if (result.data.user.role === 'support') {
                window.location.href = '/support';
            }
        } else {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage("La contraseña es incorrecta");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <div className="flex justify-center mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" className="w-48" />
                </div>

                <h2 className="text-2xl font-bold mb-6">Introduce tu contraseña</h2>

                <div className="mb-6 flex items-center justify-between">
                    <span className="text-gray-700">{email}</span>
                    <Link href="/i" className="text-blue-500 hover:underline text-sm">
                        Editar
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Contraseña*"
                            className="w-full p-3 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <EyeIcon
                            className="absolute w-5 h-5 right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        />
                    </div>

                    <Link href="/i/recuperar-contrasena" className="block text-right text-sm text-blue-500 hover:underline" onClick={handleSubmitEmail}>
                        ¿Olvidaste tu contraseña?
                    </Link>

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-md font-bold hover:bg-gray-800 transition duration-300"
                    >
                        Continuar
                    </button>
                </form>
            </div>
            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                message={alertMessage}
            />
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
        </div>
    );
}