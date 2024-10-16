"use client"

import React, { useState, useEffect } from 'react';
import { EyeIcon } from '@heroicons/react/24/solid';
import { passwordRegex, verificationCodeRegex } from '@/app/utils/regex';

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

const PasswordResetPage = () => {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [isValidCode, setIsValidCode] = useState(true);
    const [password, setPassword] = useState('');
    const [isValidPassword, setIsValidPassword] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [resendTimer, setResendTimer] = useState(23);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);



    const showAlert = (message: string) => {
        setAlertMessage(message);
        setIsAlertOpen(true);
    };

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

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        if (!isValidPassword) {
            showAlert('La contraseña debe tener al menos 8 caracteres, una mayuscula, una minuscula y un numero');
            return;
        }

        if (!isValidCode) {
            showAlert('El código debe tener 7 digitos');
            return;
        }


        const response = await fetch('http://localhost:3030/auth/change-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, code, password }),
        });

        const result = await response.json();

        if (result.success) {
            showAlert('La contraseña se ha cambiado correctamente');
            window.location.href = '/i/login';
        } else {
            showAlert(result.errors.message);
        }
    };

    const handleResendCode = async () => {
        const response = await fetch('http://localhost:3030/verification-code/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
        });
        if (response.ok) {
            showAlert('Se ha enviado un nuevo codigo a tu correo electronico');
        }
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

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const password = e.target.value;
        setPassword(password);
        setIsValidPassword(passwordRegex.test(password));
    }

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const code = e.target.value;
        setCode(code);
        setIsValidCode(verificationCodeRegex.test(code));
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
                            onChange={handleCodeChange}
                            className="w-full p-3 border border-gray-300 rounded"
                            required
                        />
                        <div className="flex justify-between mt-1">
                            {!isValidCode && (
                                <p className="text-gray-500 text-sm">
                                    El código debe tener 7 digitos
                                </p>
                            )}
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
                            value={password}
                            onChange={handlePasswordChange}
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

                    {!isValidPassword && (
                        <p className="text-gray-500 text-sm space-y-1">
                            La contraseña debe tener al menos 8 caracteres, una mayuscula, una minuscula y un numero
                        </p>
                    )}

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
};

export default PasswordResetPage;