"use client"

import React, { useState, useEffect } from 'react';
import { EyeIcon } from '@heroicons/react/24/solid';

const EmailVerificationPage = () => {


    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [resendTimer, setResendTimer] = useState(23);

    useEffect(() => {
        if (!localStorage.getItem('userEmail')) {
            window.location.href = '/i';
        }
        
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            setEmail(storedEmail);
        }

        const timer = setInterval(() => {
            setResendTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted', { code, newPassword });
    };

    const handleResendCode = () => {
        // Logic to resend verification code
        setResendTimer(23);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleChangeUrl = () => {
        window.location.href = '/i';
    }

    const handleChangeLogin = () => {
        window.location.href = '/i/login';
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md">
            <div className="flex justify-center mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" className="w-48" />
                </div>
                <h1 className="text-3xl font-bold mb-4">Verifica tu email e ingresa una nueva contraseña.</h1>
                <p className="mb-6">
                    Hemos enviado un codigo a <span className="font-semibold">{email}</span>{' '}
                    <button className="text-blue-600 underline" onClick={handleChangeUrl}>Editar</button>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            type="number"
                            placeholder="Codigo*"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded"
                            required
                        />
                        <div className="flex justify-end mt-1">
                            <button
                                type="button"
                                onClick={handleResendCode}
                                disabled={resendTimer > 0}
                                className="text-sm text-gray-500"
                            >
                                Renviar código en {resendTimer}s
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Nueva contraseña*"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            required
                        />
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                            {showPassword ? <EyeIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                        </button>
                    </div>

                    <ul className="text-sm text-gray-500 space-y-1">
                        <li>✕ Minimo de 8 caracteres</li>
                        <li>✕ Al menos una mayuscula, minuscula y un numero</li>
                    </ul>

                    <div className="flex justify-between">
                        <button type="button" className="px-4 py-2 border border-gray-300 rounded" onClick={handleChangeLogin}>
                            Regresar
                        </button>
                        <button type="submit" className="px-4 py-2 bg-black text-white rounded">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmailVerificationPage;