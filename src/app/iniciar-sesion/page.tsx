'use client'

import Link from 'next/link';
import { useState, useCallback } from 'react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import Recaptcha from '../components/recaptcha/page';

export default function LoginPage() {
    const [recaptchaToken, setRecaptchaToken] = useState<string>('');
    const [email, setEmail] = useState<string>('');

    const handleVerify = useCallback(async (token: string) => {
        if (token === recaptchaToken) return;
        setRecaptchaToken(token);
        console.log('reCAPTCHA Token:', token);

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
            console.log('Inicio de sesión exitoso');
            // Aquí puedes redirigir al usuario o realizar otra acción
        } else {
            console.error('Error de verificación de reCAPTCHA:', result.error);
            // Manejar error (mostrar mensaje al usuario, etc.)
        }
    }, [recaptchaToken]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            // Trigger reCAPTCHA verification
            document.getElementById('recaptcha-button')?.click();
        }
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
                            onChange={(e) => setEmail(e.target.value)}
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
        </GoogleReCaptchaProvider>
    );
}