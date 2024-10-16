'use client'

import React, { useState, useEffect } from 'react';
import { ChevronDownIcon, EyeIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { verificationCodeRegex, nameRegex, passwordRegex, phoneRegex, cityRegex, postalCodeRegex, stateRegex, streetNameRegex, streetNumberRegex } from '../utils/regex';

// Custom Alert Modal component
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

export default function RegisterPage() {
    useEffect(() => {
        if (!localStorage.getItem('userEmail')) {
            window.location.href = '/i';
        }
    }, []);

    const [email, setEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [countdown, setCountdown] = useState(17);

    const [code, setCode] = useState('');
    const [isCodeValid, setIsCodeValid] = useState(true);

    const [first_name, setFirstName] = useState('');
    const [isFirstNameValid, setIsFirstNameValid] = useState(true);

    const [last_name, setLastName] = useState('');
    const [isLastNameValid, setIsLastNameValid] = useState(true);

    const [password, setPassword] = useState('');
    const [isPasswordValid, setIsPasswordValid] = useState(true);

    const [telephone, setTelephone] = useState('');
    const [isTelephoneValid, setIsTelephoneValid] = useState(true);

    const [street, setStreet] = useState('');
    const [isStreetValid, setIsStreetValid] = useState(true);

    const [number_street, setNumberStreet] = useState('');
    const [isNumberStreetValid, setIsNumberStreetValid] = useState(true);

    const [neighborhood, setNeighborhood] = useState('');
    const [isNeighborhoodValid, setIsNeighborhoodValid] = useState(true);

    const [zip_code, setZipCode] = useState('');
    const [isZipCodeValid, setIsZipCodeValid] = useState(true);

    const [city, setCity] = useState('');
    const [isCityValid, setIsCityValid] = useState(true);

    const [state, setState] = useState('');
    const [isStateValid, setIsStateValid] = useState(true);

    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) setEmail(storedEmail);
    }, []);

    const showAlert = (message: string) => {
        setAlertMessage(message);
        setIsAlertOpen(true);
    };

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCode(value);
        setIsCodeValid(verificationCodeRegex.test(value));
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFirstName(value);
        setIsFirstNameValid(nameRegex.test(value));
    }

    const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setLastName(value);
        setIsLastNameValid(nameRegex.test(value));
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setPassword(value);
        setIsPasswordValid(passwordRegex.test(value));
    }

    const handleTelephoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setTelephone(value);
        setIsTelephoneValid(phoneRegex.test(value));
    }

    const handleStreetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setStreet(value);
        setIsStreetValid(streetNameRegex.test(value));
    }

    const handleNumberStreetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setNumberStreet(value);
        setIsNumberStreetValid(streetNumberRegex.test(value));
    }

    const handleNeighborhoodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setNeighborhood(value);
        setIsNeighborhoodValid(nameRegex.test(value));
    }

    const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setZipCode(value);
        setIsZipCodeValid(postalCodeRegex.test(value));
    }

    const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCity(value);
        setIsCityValid(cityRegex.test(value));
    }

    const handleStateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setState(value);
        setIsStateValid(stateRegex.test(value));
    }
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
        const interval = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 0) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const handleSubmitEmail = async () => {
        if (countdown > 0) return; // Desactivar si el countdown no ha terminado

        const response = await fetch('http://localhost:3030/verification-code/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
        });

        if (response.ok) {
            showAlert('Código enviado');
            setCountdown(17); // Reiniciar el countdown
        } else {
            showAlert('Error al enviar el código');
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isCodeValid) {
            showAlert('Por favor, introduce un código válido.');
            return;
        }

        if (!isFirstNameValid) {
            showAlert('Por favor, introduce un nombre válido.');
            return;
        }

        if (!isLastNameValid) {
            showAlert('Por favor, introduce un apellido válido.');
            return;
        }

        if (!isPasswordValid) {
            showAlert('Por favor, introduce una contraseña válida.');
            return;
        }

        if (!isTelephoneValid) {
            showAlert('Por favor, introduce un teléfono válido.');
            return;
        }

        if (!isStreetValid) {
            showAlert('Por favor, introduce una calle válida.');
            return;
        }

        if (!isNumberStreetValid) {
            showAlert('Por favor, introduce un número de calle válido.');
            return;
        }

        if (!isNeighborhoodValid) {
            showAlert('Por favor, introduce una colonia válida.');
            return;
        }

        if (!isZipCodeValid) {
            showAlert('Por favor, introduce un código postal válido.');
            return;
        }

        if (!isCityValid) {
            showAlert('Por favor, introduce una ciudad válida.');
            return;
        }

        if (!isStateValid) {
            showAlert('Por favor, introduce un estado válido.');
            return;
        }

        const userData = {
            first_name,
            last_name,
            password,
            telephone,
            code,
            email
        };

        try {
            const responseUser = await fetch('http://localhost:3030/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const responseUserData = await responseUser.json();

            if (responseUserData.error?.noCode == 430) {
                showAlert('No puedes usar ese número de teléfono');
                return;
            }

            if (responseUserData.success) {
                const addressData = {
                    street,
                    number_street,
                    neighborhood,
                    zip_code,
                    city,
                    state,
                    user_id: responseUserData.data.user_id
                };

                const addressResponse = await fetch('http://localhost:3030/address', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(addressData)
                });

                const addressDataResponse = await addressResponse.json();

                if (addressDataResponse.success) {
                    console.log('Address created:', addressDataResponse);
                    console.log('User created successfully');

                    showAlert('Usuario creado exitosamente');
                    window.location.href = '/i/login';
                } else {
                    console.error('Error creating address');
                    showAlert('Verifica los datos ingresados');
                }
            } else {
                console.error('Error creating user');
                showAlert('Verifica los datos ingresados');
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Ha ocurrido un error. Por favor, inténtalo de nuevo.');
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
                            className={`w-full p-3 border rounded pr-10 ${!isCodeValid ? 'border-red-500' : 'border-gray-300'}`}
                            value={code}
                            onChange={handleCodeChange}
                        />
                        <ArrowPathIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 cursor-pointer" onClick={handleSubmitEmail} />
                    </div>

                    {/* Mostrar mensaje de error si el código no es válido */}
                    {!isCodeValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El código debe tener el formato correcto de 7 digitos.
                        </p>
                    )}

                    <p className="text-sm text-gray-500 mb-4">Volver a enviar el código en {countdown}s</p>

                    <h1> Datos personales </h1>
                    {/* Formulario de nombre, contraseña y dirección */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Nombre*"
                            className="p-3 border border-gray-300 rounded"
                            value={first_name}
                            onChange={handleNameChange}
                        />
                        <input
                            type="text"
                            placeholder="Apellidos*"
                            className="p-3 border border-gray-300 rounded"
                            value={last_name}
                            onChange={handleLastNameChange}
                        />
                    </div>
                    {/* Mostrar mensaje de error si el nombre no es válido */}
                    {!isFirstNameValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El nombre debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}
                    {/* Mostrar mensaje de error si el apellido no es válido */}
                    {!isLastNameValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El apellido debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}

                    <div className="relative mb-2">
                        <input
                            type="tel"
                            placeholder="Teléfono*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={telephone}
                            onChange={handleTelephoneChange}
                        />
                    </div>
                    {/* Mostrar mensaje de error si el teléfono no es válido */}
                    {!isTelephoneValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El teléfono debe tener 10 dígitos.
                        </p>
                    )}


                    <h1> Contraseña </h1>
                    <div className="relative mb-2">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Contraseña*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={password}
                            onChange={handlePasswordChange}
                        />
                        <EyeIcon
                            className="absolute w-6 h-6 right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        />
                    </div>
                    {/* Mostrar mensaje de error si la contraseña no es válida */}
                    {!isPasswordValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una letra minúscula y un número.
                        </p>)
                    }


                    <h1 className="mb-4">Agrega tu dirección</h1>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Calle*"
                            className="p-3 border border-gray-300 rounded"
                            value={street}
                            onChange={handleStreetChange}
                        />
                        <input
                            type="number"
                            placeholder="Número*"
                            className="p-3 border border-gray-300 rounded"
                            value={number_street}
                            onChange={handleNumberStreetChange}
                        />
                    </div>
                    {/* Mostrar mensaje de error si la calle no es válida */}
                    {!isStreetValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La calle debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}
                    {/* Mostrar mensaje de error si el número de calle no es válido */}
                    {!isNumberStreetValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El número de calle debe ser un número.
                        </p>
                    )}

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Colonia*"
                            className="p-3 border border-gray-300 rounded"
                            value={neighborhood}
                            onChange={handleNeighborhoodChange}
                        />
                        <input
                            type="number"
                            placeholder="Código Postal*"
                            className="p-3 border border-gray-300 rounded"
                            value={zip_code}
                            onChange={handleZipCodeChange}
                        />
                    </div>
                    {/* Mostrar mensaje de error si la colonia no es válida */}
                    {!isNeighborhoodValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La colonia debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}
                    {/* Mostrar mensaje de error si el código postal no es válido */}
                    {!isZipCodeValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El código postal debe tener 5 dígitos.
                        </p>
                    )}

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Ciudad*"
                            className="p-3 border border-gray-300 rounded"
                            value={city}
                            onChange={handleCityChange}
                        />
                        <input
                            type="text"
                            placeholder="Estado*"
                            className="p-3 border border-gray-300 rounded"
                            value={state}
                            onChange={handleStateChange}
                        />
                    </div>
                    {/* Mostrar mensaje de error si la ciudad no es válida */}
                    {!isCityValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La ciudad debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}
                    {/* Mostrar mensaje de error si el estado no es válido */}
                    {!isStateValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El estado debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}

                    <button type="submit" className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300">
                        Crear una cuenta
                    </button>
                </form>
            </div>
            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                message={alertMessage}
            />
        </div>
    );
}
