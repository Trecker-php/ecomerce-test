'use client'

import Link from 'next/link';
import { useState, useCallback, useEffect } from 'react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { emailRegex } from '@/app/utils/regex';
import { sendEmailCode } from '../api/requests';
import { verifyToken, verifyRecaptcha, verifyEmail } from '../api/requests';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

export default function MainPage() {
    // Estado para controlar el loading
    const [isLoading, setIsLoading] = useState(false);
    const { executeRecaptcha } = useGoogleReCaptcha();
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            verifyToken(token).then((response) => {
                if (response.success) {
                    window.location.href = '/';
                }
            });
        }
    }, []);

    const [recaptchaToken, setRecaptchaToken] = useState<string>('');
    const [email, setEmail] = useState<string>('');

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
    };

    const handleVerify = useCallback(async (token: string) => {


        // Iniciar el loading
        setIsLoading(true);

        try {
            console.log('Token de reCAPTCHA:', response);
            if (response.success) {
                const verification = await verifyEmail(email);
                // Guardar el email en localStorage
                localStorage.setItem('userEmail', email);
                if (verification.success) {
                    await sendEmailCode({ email });
                    window.location.href = '/registrarse';
                } else {
                    window.location.href = '/i/login';
                }
            } else {
                alert("Favor de intentar de nuevo");
                console.error('Error de verificación de reCAPTCHA:', response.error);
            }
        } catch (error) {
            console.error('Error en la verificación:', error);
        } finally {
            // Desactivar el loading después del proceso
            setIsLoading(false);
        }
    }, [recaptchaToken, email]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!executeRecaptcha) {
            console.error('reCAPTCHA no está listo');
            return;
        }
        const token = await executeRecaptcha("form_submit");

        const response = await verifyRecaptcha(token);

        const data = await response.json();

        if (data.success) {
            console.log('reCAPTCHA verificado con éxito');
        } else {
            alert("Favor de intentar de nuevo");
            console.error('Error de verificación de reCAPTCHA:', data['error-codes']);
        }

        // Validar el email antes de continuar
        if (!emailRegex.test(email)) {
            alert('Por favor, introduce un correo electrónico válido.');
            return;
        }

        // Si el correo es válido, realizar el siguiente paso
        document.getElementById('recaptcha-button')?.click();
    };

    return (
        <div>
            <div className="flex flex-col items-center min-h-screen bg-white p-4">
                <div className="w-full max-w-lg p-8 mt-4 rounded ">
                    <div className="flex top-0 left-0 space-x-4 mb-8">
                        <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width="150" height="24" />
                    </div>

                    <h2 className="text-2xl font-inter mb-6">
                        Introduce tu dirección de correo electrónico para unirte o iniciar sesión.
                    </h2>

                    <div className="flex items-center justify-between mb-4">
                        <span>México</span>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <label className='bg-white  text-xs absolute -mt-2 px-2 ml-2'>
                            Correo Electrónico
                        </label>
                        <input
                            type="email"
                            className="w-full p-3 border border-gray-300 rounded-lg mb-4  focus:border-blue-500 focus:outline-none"
                            value={email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleEmailChange(e)}
                            required
                        />

                        <button />

                        <button type="submit" className="w-full btn btn-blue py-3 rounded font-bold hover:bg-gray-800 transition duration-300 mb-4">
                            Continuar
                        </button>
                    </form>

                    <Link href="/">
                        <button className="w-full bg-gray-300 btn text-black py-3 rounded font-bold hover:bg-gray-400 transition duration-300">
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
        </div >

    );
}
