import { useState, useEffect } from 'react';
import AlertModal from '@/app/components/alert/AlertModal';
import { verifyToken } from '@/app/api/requests';

interface Address {
    name: string;
    res_partner_address_web_id: number;
    street: string;
    number_street: string;
    neighborhood: string;
    zip_code: string;
    city: string;
    state: string;
    res_partner_id?: number;
    created_at: string;
    updated_at: string;
}

interface AddressForm {
    name: string;
    street: string;
    number_street: string;
    neighborhood: string;
    zip_code: string;
    city: string;
    state: string;
    res_partner_id?: number;
}


export default function Direcciones() {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [editing, setEditing] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [addressForm, setAddressForm] = useState<AddressForm>({
        name: '',
        street: '',
        number_street: '',
        neighborhood: '',
        zip_code: '',
        city: '',
        state: ''
    });
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    useEffect(() => {
        fetchAddresses();
    }, []);

    const fetchAddresses = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:3030/address/by-user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token }),
            });
            const result = await response.json();
            if (result.success) {
                setAddresses(result.data);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleEdit = (address: Address) => {
        setEditing(address.res_partner_address_web_id);
        setAddressForm({
            name: address.name,
            street: address.street,
            number_street: address.number_street,
            neighborhood: address.neighborhood,
            zip_code: address.zip_code,
            city: address.city,
            state: address.state
        });
        setShowForm(true);
    };

    const handleDelete = async (address_id: number) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3030/address/`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ address_id, token }),
            });
            setAlertMessage('Dirección eliminada correctamente');
            setIsAlertOpen(true);
            const result = await response.json();
            if (result.success) {
                await fetchAddresses();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if(addressForm.zip_code.length > 5 || isNaN(Number(addressForm.zip_code))){
                setAlertMessage('El código postal debe tener menos de 5 caracteres y debe ser un número');
                setIsAlertOpen(true);
                return;
            }

            const token = localStorage.getItem('token');
            const url = editing ? 'http://localhost:3030/address' : 'http://localhost:3030/address/new';
            const method = editing ? 'PUT' : 'POST';
            // Si es un POST (nueva dirección), necesitamos obtener primero el res_partner_id
            let body = {
                ...addressForm,
                ...(editing && { address_id: editing }),
                token
            };

            if (method === 'POST') {
                // Verificar el token para obtener el res_partner_id
                const tokenVerification = await verifyToken(token || '');
                if (tokenVerification.success) {
                    body = {
                        ...body,
                        res_partner_id: tokenVerification.data.user.res_partner_id
                    };
                }
            }
            const response = await fetch(url, {
                
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            const result = await response.json();
            if (result.success) {
                if (editing) {
                    setAlertMessage('Dirección actualizada correctamente');
                } else {
                    setAlertMessage('Dirección guardada correctamente');
                }
                setIsAlertOpen(true);
                await fetchAddresses();
                handleCancel();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleCancel = () => {
        setEditing(null);
        setShowForm(false);
        setAddressForm({
            name: '',
            street: '',
            number_street: '',
            neighborhood: '',
            zip_code: '',
            city: '',
            state: ''
        });
    };

    return (
        <div className="flex flex-col w-full h-full max-w-4xl mx-auto p-6">
            <h1 className="text-2xl font-bold text-center mb-6">Mis direcciones</h1>

            <div className="flex flex-col w-full">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold">Direcciones</h2>
                    {!showForm && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Agregar dirección
                        </button>
                    )}
                </div>

                {showForm && (
                    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block mb-2">Nombre</label>
                                <input
                                    type="text"
                                    value={addressForm.name}
                                    onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Calle</label>
                                <input
                                    type="text"
                                    value={addressForm.street}
                                    onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Número</label>
                                <input
                                    type="text"
                                    value={addressForm.number_street}
                                    onChange={(e) => setAddressForm({ ...addressForm, number_street: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Colonia</label>
                                <input
                                    type="text"
                                    value={addressForm.neighborhood}
                                    onChange={(e) => setAddressForm({ ...addressForm, neighborhood: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Código Postal</label>
                                <input
                                    type="text"
                                    value={addressForm.zip_code}
                                    onChange={(e) => setAddressForm({ ...addressForm, zip_code: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Ciudad</label>
                                <input
                                    type="text"
                                    value={addressForm.city}
                                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2">Estado</label>
                                <input
                                    type="text"
                                    value={addressForm.state}
                                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                                    className="w-full px-3 py-2 border rounded"
                                    required
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="submit"
                                className="flex items-center px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                                {editing ? 'Actualizar' : 'Guardar'}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                                Cancelar
                            </button>
                        </div>
                    </form>
                )}

                <div className="space-y-4">
                    {addresses.map((address) => (
                        <div key={address.res_partner_address_web_id} className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{address.name}</p>
                                <p className="text-gray-600"> {address.street}, {address.number_street}, {address.neighborhood}, {address.city}, {address.state} </p>
                                <p className="text-gray-600">C.P. {address.zip_code}</p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(address)}
                                    className="flex items-center text-blue-500 hover:text-acuario-blue"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => handleDelete(address.res_partner_address_web_id)}
                                    className="flex items-center text-red-500 hover:text-red-700"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                message={alertMessage}
            />
        </div>
    );
}