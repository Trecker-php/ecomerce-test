'use client'

import React, { useState, useEffect } from 'react';
import { ChevronDownIcon, EyeIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { verificationCodeRegex, nameRegex, passwordRegex, phoneRegex, cityRegex, postalCodeRegex, stateRegex, streetNameRegex, streetNumberRegex } from '../utils/regex';
import AlertModal from '../components/alert/AlertModal';
import { sendEmailCode, createAddress, createAccount, verifyToken } from '../api/requests';
import { setCookie } from 'cookies-next';
import Swal from 'sweetalert2';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import ForwardToInboxIcon from '@mui/icons-material/ForwardToInbox';

export default function RegisterPage() {
    useEffect(() => {
        if (!localStorage.getItem('userEmail')) {
            window.location.href = '/i';
        }
    }, []);

    const [email, setEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [countdown, setCountdown] = useState(5);

    const [username, setUsername] = useState('');
    const [isUsernameValid, setIsUsernameValid] = useState(true);

    const [mobile, setMobile] = useState('');
    // const [isMobileValid, setIsMobileValid] = useState(true);

    const [code, setCode] = useState('');
    const [isCodeValid, setIsCodeValid] = useState(true);

    // const [first_name, setFirstName] = useState('');
    // const [isFirstNameValid, setIsFirstNameValid] = useState(true);

    // const [last_name, setLastName] = useState('');
    // const [isLastNameValid, setIsLastNameValid] = useState(true);

    const [password, setPassword] = useState('');
    const [isPasswordValid, setIsPasswordValid] = useState(true);

    const [phone, setPhone] = useState('');
    // const [isPhoneValid, setIsPhoneValid] = useState(true);

    // const [street, setStreet] = useState('');
    // const [isStreetValid, setIsStreetValid] = useState(true);

    // const [number_street, setNumberStreet] = useState('');
    // const [isNumberStreetValid, setIsNumberStreetValid] = useState(true);

    // const [neighborhood, setNeighborhood] = useState('');
    // const [isNeighborhoodValid, setIsNeighborhoodValid] = useState(true);

    // const [zip_code, setZipCode] = useState('');
    // const [isZipCodeValid, setIsZipCodeValid] = useState(true);

    // const [city, setCity] = useState('');
    // const [isCityValid, setIsCityValid] = useState(true);

    // const [state, setState] = useState('');
    // const [isStateValid, setIsStateValid] = useState(true);

    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const [loadingEmail, setLoadingEmail] = useState(false);

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) setEmail(storedEmail);
    }, []);

    const showAlert = (message: string) => {
        setAlertMessage(message);
        setIsAlertOpen(true);
    };

    const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, validator: RegExp, setValid: React.Dispatch<React.SetStateAction<boolean>>) =>
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            setter(value);
            setValid(validator.test(value));
        };

    const handleCodeChange = handleInputChange(setCode, verificationCodeRegex, setIsCodeValid);
    // const handleNameChange = handleInputChange(setFirstName, nameRegex, setIsFirstNameValid);
    // const handleLastNameChange = handleInputChange(setLastName, nameRegex, setIsLastNameValid);
    const handlePasswordChange = handleInputChange(setPassword, passwordRegex, setIsPasswordValid);
    // const handlePhoneChange = handleInputChange(setPhone, phoneRegex, setIsPhoneValid);
    // const handleStreetChange = handleInputChange(setStreet, streetNameRegex, setIsStreetValid);
    // const handleNumberStreetChange = handleInputChange(setNumberStreet, streetNumberRegex, setIsNumberStreetValid);
    // const handleNeighborhoodChange = handleInputChange(setNeighborhood, nameRegex, setIsNeighborhoodValid);
    // const handleZipCodeChange = handleInputChange(setZipCode, postalCodeRegex, setIsZipCodeValid);
    // const handleCityChange = handleInputChange(setCity, cityRegex, setIsCityValid);
    // const handleStateChange = handleInputChange(setState, stateRegex, setIsStateValid);
    const handleUsernameChange = handleInputChange(setUsername, nameRegex, setIsUsernameValid);
    // const handleMobileChange = handleInputChange(setMobile, phoneRegex, setIsMobileValid);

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


    }, []);

    useEffect(() => {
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
    }, [countdown])

    const handleSubmitEmail = async () => {
        if (countdown > 0) return;
        setLoadingEmail(true);

        let response;

        if (email) {
            response = await sendEmailCode({ email });
            if (response.success) {
                Swal.fire({
                    title: "Codigo enviado",
                    width: 800,
                    heightAuto: true,
                    icon: "success",
                    timer: 2000,
                    confirmButtonColor: "#008CFF",
                })
                setCountdown(17);
                setLoadingEmail(false);
            } else {
                showAlert('Error al enviar el código');
            }
        } else {
            showAlert('El correo electrónico no está disponible.');
        }

    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validations = [
            { valid: isCodeValid, message: 'Por favor, introduce un código válido.' },
            { valid: isUsernameValid, message: 'Por favor, introduce un nombre de usuario válido.' },
            // { valid: isFirstNameValid, message: 'Por favor, introduce un nombre válido.' },
            // { valid: isLastNameValid, message: 'Por favor, introduce un apellido válido.' },
            { valid: isPasswordValid, message: 'Por favor, introduce una contraseña válida.' },
            // { valid: isPhoneValid, message: 'Por favor, introduce un teléfono válido.' },
            // { valid: isStreetValid, message: 'Por favor, introduce una calle válida.' },
            // { valid: isNumberStreetValid, message: 'Por favor, introduce un número de calle válido.' },
            // { valid: isNeighborhoodValid, message: 'Por favor, introduce una colonia válida.' },
            // { valid: isZipCodeValid, message: 'Por favor, introduce un código postal válido.' },
            // { valid: isCityValid, message: 'Por favor, introduce una ciudad válida.' },
            // { valid: isStateValid, message: 'Por favor, introduce un estado válido.' },
        ];
        if (username == "") {
            Swal.fire({
                title: "Por favor, introduce un nombre de usuario válido.",
                width: 800,
                heightAuto: true,
                icon: "warning",
                timer: 2000,
                confirmButtonColor: "#008CFF",
            })
            return;
        }
        else if (password == "") {
            Swal.fire({
                title: "Por favor, introduce una contraseña válida.",
                width: 800,
                heightAuto: true,
                icon: "warning",
                timer: 2000,
                confirmButtonColor: "#008CFF",
            })
            return;

        }

        for (const { valid, message } of validations) {
            console.log('Validation check:', { valid, message });
            if (!valid) {
                Swal.fire({
                    title: message,
                    width: 800,
                    heightAuto: true,
                    icon: "warning",
                    timer: 2000,
                    confirmButtonColor: "#008CFF",
                })
                return;
            }
        }

        // const name = `${first_name} ${last_name}`;

        const userData = {
            name: username, // name,
            phone: phone || '',
            mobile: mobile || '',
            email: email || '',
            password,
            username,
            code,
        };
        console.log(userData, "ejejejj")

        try {
            setIsLoading(true);
            const responseUser = await createAccount(userData);
            console.log(responseUser, "respuesta de crear usuario");
            if (responseUser.error?.noCode == 430) {
                showAlert('No puedes usar ese número de teléfono');
                setIsLoading(false);
                return;
            }
            if (responseUser.success) { // && responseUser.data?.data?.user
                const user = responseUser.data.data.user;
                const resPartnerId = user.res_partner_id;

                if (!resPartnerId) {
                    console.error('El usuario no tiene un res_partner_id');
                    showAlert('Error al crear el usuario. Falta información.');
                    setIsLoading(false);
                    return;
                }

                const addressData = {
                    street: '', // street,
                    name: '', // name,
                    number_street: '', // number_street,
                    neighborhood: '', // neighborhood,
                    zip_code: '', // zip_code,
                    city: '', // city,
                    state: '', // state,
                    res_partner_id: resPartnerId
                };

                const addressResponse = await createAddress(addressData);

                if (addressResponse.success) {

                    localStorage.setItem('token', responseUser.data.data.access_token);
                    setCookie('token', responseUser.data.data.access_token);
                    setCookie('user', responseUser.data_odoo?.result?.token || '');

                    showAlert('Usuario creado exitosamente');
                    setIsLoading(false);
                    window.location.href = '/';
                } else {
                    console.error('Error creating address');
                    console.log('Address response:', addressResponse);
                    showAlert('Verifica los datos de la direccion');
                }
            } else {
                console.error('Error creating user', e, responseUser.error);
                Swal.fire({
                    title: "Error, contacte con soporte",
                    width: 800,
                    heightAuto: true,
                    icon: "error",
                    timer: 2000,
                    confirmButtonColor: "#008CFF",
                })
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Ha ocurrido un error. Por favor, inténtalo de nuevo.');
        } finally {
            setIsLoading(false);
        }

    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md mb-4">
                <div className="flex top-0 left-0 space-x-4 mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width="150" height="24" />
                </div>

                <h1 className="text-2xl font-bold font-roboto mb-4">Vamos a registrarte en Pinturas Acuario del Norte S.A de C.V.</h1>

                <p className="mb-4">
                    Hemos enviado un código a<br />
                    {email ? email : '(correo)'} <Link href="/i"><span className="text-gray-500 underline cursor-pointer">Editar</span></Link>
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="relative mb-4">
                        <input
                            type="text"
                            placeholder="Código*"
                            className={`w-full p-3 border rounded-lg pr-10  focus:border-blue-500 focus:outline-none ${!isCodeValid ? 'border-red-500' : 'border-gray-300'}`}
                            value={code}
                            onChange={handleCodeChange}
                            required
                        />
                        {/*<ArrowPathIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 cursor-pointer"  onClick={handleSubmitEmail} 
                        />*/}
                        <Button
                            className="!absolute !right-0 top-1/2 !-translate-y-1/2 !w-auto !h-auto"
                            loading={countdown > 0}
                            loadingPosition="center"
                            onClick={handleSubmitEmail}
                            disabled={loadingEmail}
                            variant="text" >
                            {loadingEmail ? (
                                <ForwardToInboxIcon />
                            ) : (
                                <SendIcon />
                            )}
                        </Button>
                    </div>

                    {/* Mostrar mensaje de error si el código no es válido */}
                    {!isCodeValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El código debe tener el formato correcto de 7 digitos.
                        </p>
                    )}
                    {countdown === 0 ? (
                        <p className="text-sm text-green-500 mb-4">Puede volver a pedir un codigo</p>
                    ) : (
                        <p className="text-sm text-gray-500 mb-4">Volver a enviar el código en {countdown}s</p>
                    )}

                    <h1> Nombre de usuario </h1>
                    <div className="relative mb-2">
                        <input
                            type="text"
                            placeholder="Nombre de usuario*"
                            className="w-full p-3 border border-gray-300 rounded-lg  focus:border-blue-500 focus:outline-none pr-10"
                            value={username}
                            onChange={handleUsernameChange}
                        />
                    </div>

                    {/* Mostrar mensaje de error si el nombre de usuario no es válido */}
                    {!isUsernameValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El nombre de usuario debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )}

                    {/* <h1> Datos personales </h1> */}
                    {/* Formulario de nombre, contraseña y dirección */}
                    {/* <div className="grid grid-cols-2 gap-4 mb-4">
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
                    </div> */}
                    {/* Mostrar mensaje de error si el nombre no es válido */}
                    {/* {!isFirstNameValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El nombre debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}
                    {/* Mostrar mensaje de error si el apellido no es válido */}
                    {/* {!isLastNameValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El apellido debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}

                    {/* <div className="relative mb-2">
                        <input
                            type="tel"
                            placeholder="Teléfono*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={phone}
                            onChange={handlePhoneChange}
                        />
                    </div> */}

                    {/* <div className='relative mb-2'>
                        <input
                            type="tel"
                            placeholder="Mobile*"
                            className="w-full p-3 border border-gray-300 rounded pr-10"
                            value={mobile}
                            onChange={handleMobileChange}
                        />
                    </div> */}

                    {/* Mostrar mensaje de error si el teléfono no es válido */}
                    {/* {!isMobileValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El teléfono debe tener 10 dígitos.
                        </p>
                    )} */}

                    {/* Mostrar mensaje de error si el teléfono no es válido */}
                    {/* {!isPhoneValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El teléfono debe tener 10 dígitos.
                        </p>
                    )} */}


                    <h1> Contraseña </h1>
                    <div className="relative mb-2">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Contraseña*"
                            className="w-full p-3 border border-gray-300 rounded-lg  focus:border-blue-500 focus:outline-none pr-10"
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


                    {/* <h1 className="mb-4">Agrega tu dirección</h1> */}
                    {/* <div className="grid grid-cols-2 gap-4 mb-4">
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
                    </div> */}
                    {/* Mostrar mensaje de error si la calle no es válida */}
                    {/* {!isStreetValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La calle debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}
                    {/* Mostrar mensaje de error si el número de calle no es válido */}
                    {/* {!isNumberStreetValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El número de calle debe ser un número.
                        </p>
                    )} */}

                    {/* <div className="grid grid-cols-2 gap-4 mb-4">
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
                    </div> */}
                    {/* Mostrar mensaje de error si la colonia no es válida */}
                    {/* {!isNeighborhoodValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La colonia debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}
                    {/* Mostrar mensaje de error si el código postal no es válido */}
                    {/* {!isZipCodeValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El código postal debe tener 5 dígitos.
                        </p>
                    )} */}

                    {/* <div className="grid grid-cols-2 gap-4 mb-4">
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
                    </div> */}
                    {/* Mostrar mensaje de error si la ciudad no es válida */}
                    {/* {!isCityValid && (
                        <p className="text-red-500 text-sm mb-4">
                            La ciudad debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}
                    {/* Mostrar mensaje de error si el estado no es válido */}
                    {/* {!isStateValid && (
                        <p className="text-red-500 text-sm mb-4">
                            El estado debe tener al menos 3 letras y no se aceptan caracteres especiales.
                        </p>
                    )} */}

                    <button type="submit" className="w-full btn-blue btn mt-4 bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300">
                        Crear cuenta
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
