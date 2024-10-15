'use client'

import React, { useEffect } from 'react';
import Navbar from "../components/navbar/Navbar";

const ContactDetails = () => {

    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [firstName, setFirstName] = React.useState('');
    const [lastName, setLastName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [phone, setPhone] = React.useState('');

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
                setIsLoggedIn(true);
                setFirstName(result.data.user.first_name + " " + result.data.user.last_name);
                // setLastName(result.data.user.last_name);
                setEmail(result.data.user.email);
                setPhone(result.data.user.telephone);
            } else {
                setIsLoggedIn(false);
            }
        };
        verifyToken();
    }, []);

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="rounded-lg overflow-hidden shadow-md">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28800.02586901494!2d-103.44885349273683!3d25.538269203111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868fdb9ff3fea0a7%3A0x33fa08ff004fe952!2sPinturas%20Acuario!5e0!3m2!1sen!2smx!4v1727979933259!5m2!1sen!2smx" className="border:0 w-full" width="600" height="450" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Detalles de contacto</h1>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">Nuestra ubicacion</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            Av. Juarez 3243-OTE, Nuevo Torreón, <br />27060 Torreón, Coah.
                        </p>
                        <h2 className="text-2xl font-semibold mt-6 mb-4">Departamentos</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            info@example.com
                        </p>
                        <p className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            support@example.com
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">Llamanos</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +123 456 7890
                        </p>
                        <p className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +123 456 7891
                        </p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Comunicate con nosotros</h2>
                    <form>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Nombre</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={isLoggedIn ? `${firstName} ${lastName}` : `${firstName} ${lastName}`}
                                onChange={(e) => {
                                    if (!isLoggedIn) {
                                        const [newFirstName, ...rest] = e.target.value.split(' ');
                                        setFirstName(newFirstName);
                                        setLastName(rest.join(' '));
                                    }
                                }}
                                className="w-full px-3 py-2 border rounded-lg"
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="sucursal" className="block text-gray-700 font-bold mb-2">Sucursal a la que se quiere contactar</label>
                            <select id="sucursal" name="sucursal" className="w-full px-3 py-2 border rounded-lg">
                                <option value="cuauhtemoc">Cuauhtémoc</option>
                                <option value="lazaro-cardenas">Lázaro Cárdenas</option>
                                <option value="Allende">Allende</option>
                                <option value="calle-12">Calle 12</option>
                                <option value="madero">Madero</option>
                                <option value="avila-camacho">Ávila Camacho</option>
                                <option value="division-del-norte">División del Norte</option>
                                <option value="juarez">Juárez</option>
                                <option value="aviacion">Avición</option>
                                <option value="bravo">Bravo</option>
                                <option value="lazaro-cardenas-dgo">Lázaro Cardenas Dgo</option>
                                <option value="lafragua-saltillo">Lafragua Saltillo</option>
                                <option value="juventud-dgo">Juventud Dgo</option>
                                <option value="cardenas-saltillo">Cárdenas Saltillo</option>
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="correo_departamento" className="block text-gray-700 font-bold mb-2">Departamento</label>
                            <select id="correo_departamento" name="correo_departamento" className="w-full px-3 py-2 border rounded-lg">
                                <option value="ventas">Ventas</option>
                                <option value="soporte">Soporte</option>
                                <option value="facturacion">Facturación</option>
                                <option value="sistemas">Sistemas</option>
                                <option value="infraestructura">Infraestructura</option>
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="phone" className='block text-gray-700 font-bold mb-2'>Telefono</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={phone}
                                onChange={(e) => !isLoggedIn && setPhone(e.target.value)}
                                className='w-full px-3 py-2 border rounded-lg'
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={email}
                                onChange={(e) => !isLoggedIn && setEmail(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg"
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">Titulo</label>
                            <input type="text" id="subject" name="subject" className="w-full px-3 py-2 border rounded-lg" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Mensaje</label>
                            <textarea id="message" name="message" rows={4} className="w-full px-3 py-2 border rounded-lg"></textarea>
                        </div>
                        <button type="submit" className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300">Enviar</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactDetails;