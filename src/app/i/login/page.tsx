'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { EyeIcon } from '@heroicons/react/24/solid';
import { setCookie } from 'cookies-next';
import AlertModal from '../../components/alert/AlertModal';
import { sendEmailCode, verifyToken, login } from '@/app/api/requests';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    useEffect(() => {

        const verifyUserToken = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                const response = await verifyToken(token);
                if (response.success) {
                    window.location.href = '/';
                }
            }
        };
        verifyUserToken();

        const storedEmail = localStorage.getItem('userEmail');
        if (!storedEmail) {
            window.location.href = '/i';
        } else {
            setEmail(storedEmail);
        }
    }, []);

    const handleSubmitEmail = async () => {
        setIsLoading(true);
        await sendEmailCode({ email });
        setIsLoading(false);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const email = localStorage.getItem('userEmail');
        if (!email) return;

        const responseLogin = await login(email, password);

        console.log(responseLogin);

        if (responseLogin.success) {
            localStorage.removeItem('userEmail');
            localStorage.setItem('token', responseLogin.data.access_token);
            setCookie('token', responseLogin.data.access_token);
            setCookie('user', responseLogin.data.odoo_token);
            switch (responseLogin.data.user.role) {
                case 'admin':
                    window.location.href = '/admin';
                    break;
                case 'user':
                    window.location.href = '/';
                    break;
                case 'officer':
                    window.location.href = '/officer';
                    break;
                case 'support':
                    window.location.href = '/support';
                    break;
                default:
                    setIsLoading(false);
                    setIsAlertOpen(true);
                    setAlertMessage("Rol de usuario desconocido");
                    break;
            }
        } else if (responseLogin.errors.code === "password") {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage("La contraseña es incorrecta");
        }else {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage("Por favor, inténtelo más tarde");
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