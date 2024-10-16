'use client'

import { useEffect, useState } from 'react';
import Navbar from "../components/navbar/Navbar";
import { nameRegex, phoneRegex, emailRegex } from '../utils/regex'; 

const ContactDetails = () => {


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

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [stores, setStores] = useState<{ store_id: number; slug_store: string; name_store: string }[]>([]);
    const [departments, setDepartments] = useState<{ departament_id: number; slug_departament: string; name_departament: string; email: string }[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();    
        const formData = new FormData(e.currentTarget);
        
        // Find the selected store and department
        const selectedStore = stores.find(store => store.slug_store === formData.get('sucursal'));
        const selectedDepartment = departments.find(dept => dept.slug_departament === formData.get('correo_departamento'));
    
        const data = {
            name_store: selectedStore?.name_store || '',
            name_departament: selectedDepartment?.name_departament || '',
            email_departament: selectedDepartment?.email || '',
            user_name: formData.get('name') as string,
            user_phone: formData.get('phone') as string,
            user_email: formData.get('email') as string,
            report_title: formData.get('subject') as string,
            report_message: formData.get('message') as string,
        };
    
        try {
            setIsLoading(true);
            const response = await fetch('http://localhost:3030/reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
    
            const result = await response.json();
            if (result.status === 201) {
                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage('Mensaje enviado correctamente');
            } else {
                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage('Verifica los datos ingresados');
            }
        } catch (error) {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage('Ocurrió un error al enviar el mensaje');
        }
    }

    useEffect(() => {
        const fetchStores = async () => {
            const response = await fetch('http://localhost:3030/stores');
            const result = await response.json();
            if (result.status === 200) {
                setStores(result.data);
            }
        };

        const fetchDepartments = async () => {
            const response = await fetch('http://localhost:3030/departaments');
            const result = await response.json();
            if (result.status === 200) {
                setDepartments(result.data);
            }
        };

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
                setFirstName(result.data.user.first_name + ' ' + result.data.user.last_name);     
                setEmail(result.data.user.email);
                setPhone(result.data.user.telephone);
            } else {
                setIsLoggedIn(false);
            }
        };

        fetchStores();
        fetchDepartments();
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
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">Llamanos</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +52 1 871 718 3868
                        </p>
                        <p className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +52 1 55 5321 2500
                        </p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Comunicate con nosotros</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Nombre</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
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
                                <option value="">Seleccione una sucursal</option>
                                {stores.map(store => (
                                    <option key={store.store_id} value={store.slug_store}>
                                        {store.name_store}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="correo_departamento" className="block text-gray-700 font-bold mb-2">Departamento</label>
                            <select id="correo_departamento" name="correo_departamento" className="w-full px-3 py-2 border rounded-lg">
                                <option value="">Seleccione un departamento</option>
                                {departments.map(dept => (
                                    <option key={dept.departament_id} value={dept.slug_departament}>
                                        {dept.name_departament}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="phone" className='block text-gray-700 font-bold mb-2'>Telefono</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={phone}
                                required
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
                                required
                                value={email}
                                onChange={(e) => !isLoggedIn && setEmail(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg"
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">Titulo</label>
                            <input type="text" id="subject" required name="subject" className="w-full px-3 py-2 border rounded-lg" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Mensaje</label>
                            <textarea id="message" required name="message" rows={4} className="w-full px-3 py-2 border rounded-lg"></textarea>
                        </div>
                        <button type="submit" className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300">Enviar</button>
                    </form>
                </div>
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

export default ContactDetails;