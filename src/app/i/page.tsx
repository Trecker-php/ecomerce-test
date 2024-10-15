'use client'

import Link from 'next/link';
import { useState, useCallback, useEffect } from 'react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import Recaptcha from '../components/recaptcha/page';
import { emailRegex } from '@/app/utils/regex';

export default function MainPage() {
    // Estado para controlar el loading
    const [isLoading, setIsLoading] = useState(false);

    // Al momento de iniciar que se borre lo que haya en el localstorage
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
    }, []);

    const [recaptchaToken, setRecaptchaToken] = useState<string>('');
    const [email, setEmail] = useState<string>('');

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
    };

    const handleVerify = useCallback(async (token: string) => {
        if (token === recaptchaToken) return;
        setRecaptchaToken(token);
        console.log('reCAPTCHA Token:', token);

        // Iniciar el loading
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:3030/verify-recaptcha', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token }),
            });

            const result = await response.json();
            console.log(result);

            if (result.success) {
                const verification = await fetch('http://localhost:3030/auth/verify-email', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email }),
                });

                const verificationData = await verification.json();

                // Guardar el email en localStorage
                localStorage.setItem('userEmail', email);

                if (verificationData.success) {
                    await fetch('http://localhost:3030/verification-code/send', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ email }),
                    });

                    window.location.href = '/registrarse';
                } else {
                    window.location.href = '/i/login';
                }
            } else {
                alert("Favor de intentar de nuevo");
                console.error('Error de verificación de reCAPTCHA:', result.error);
            }
        } catch (error) {
            console.error('Error en la verificación:', error);
        } finally {
            // Desactivar el loading después del proceso
            setIsLoading(false);
        }
    }, [recaptchaToken, email]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Validar el email antes de continuar
        if (!emailRegex.test(email)) {
            alert('Por favor, introduce un correo electrónico válido.');
            return;
        }

        // Si el correo es válido, realizar el siguiente paso
        document.getElementById('recaptcha-button')?.click();
    };

    return (
        <GoogleReCaptchaProvider reCaptchaKey="6LdOv1wqAAAAAKA2NsUS11karI6W6cnTrKCIoJ0s">
            <div className="flex flex-col items-center min-h-screen bg-white p-4">
                <div className="w-full max-w-md">
                    <div className="flex justify-center space-x-4 mb-8">
                        <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width="200" height="24" />
                    </div>

                    <h2 className="text-2xl font-bold text-center mb-6">
                        Introduce tu dirección de correo electrónico para unirte o iniciar sesión.
                    </h2>

                    <div className="flex items-center justify-between mb-4">
                        <span>México</span>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            className="w-full p-3 border border-gray-300 rounded mb-4"
                            value={email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleEmailChange(e)}
                            required
                        />

                        <Recaptcha action="login" onVerify={handleVerify} />

                        <button type="submit" className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300 mb-4">
                            Continuar
                        </button>
                    </form>

                    <Link href="/">
                        <button className="w-full bg-gray-300 text-black py-3 rounded font-bold hover:bg-gray-400 transition duration-300">
                            Volver
                        </button>
                    </Link>
                </div>
            </div>

            {/* Loading Screen */}
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
        </GoogleReCaptchaProvider>
    );
}
