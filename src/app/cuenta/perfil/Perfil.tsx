import { useState, useEffect } from 'react';

interface UserData {
    user_id: number;
    first_name: string;
    last_name: string;
    email: string;
    telephone: string;
    role: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

interface EditForm {
    token: string;
    first_name: string;
    last_name: string;
    telephone: string;
}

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

export default function Perfil() {
    const [userData, setUserData] = useState<UserData | null>(null);
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState<EditForm>({
        token: '',
        first_name: '',
        last_name: '',
        telephone: ''
    });
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    useEffect(() => {
        const verifyToken = async () => {
            try {
                const response = await fetch('http://localhost:3030/auth/verify-token', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ token: localStorage.getItem('token') }),
                });

                const result = await response.json();

                if (!result.success) {
                    window.location.href = '/i';
                } else {
                    const user = result.data.user;
                    setUserData(user);
                    setEditForm({
                        token: localStorage.getItem('token') || '',
                        first_name: user.first_name,
                        last_name: user.last_name,
                        telephone: user.telephone
                    });
                }
            } catch (error) {
                console.error('Error:', error);
            }
        };
        verifyToken();
    }, []);

    const handleEdit = () => {
        setEditing(true);
    };

    const handleCancel = () => {
        if (userData) {
            setEditing(false);
            setEditForm({
                token: localStorage.getItem('token') || '',
                first_name: userData.first_name,
                last_name: userData.last_name,
                telephone: userData.telephone
            });
        }
    };

    const handleSave = async () => {
        try {
            const response = await fetch('http://localhost:3030/user/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editForm)
            });

            const result = await response.json();
            if (result.success && userData) {
                setUserData({
                    ...userData,
                    first_name: editForm.first_name,
                    last_name: editForm.last_name,
                    telephone: editForm.telephone
                });
                setEditing(false);
                setIsAlertOpen(true);
                setAlertMessage('Información actualizada correctamente');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    if (!userData) return <div>Cargando...</div>;

    return (
        <div className="flex flex-col w-full h-full max-w-2xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Mi información</h1>
                {!editing ? (
                    <button 
                        onClick={handleEdit}
                        className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                        </svg>
                        Editar
                    </button>
                ) : (
                    <div className="flex gap-2">
                        <button 
                            onClick={handleSave}
                            className="flex items-center px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                            Guardar
                        </button>
                        <button 
                            onClick={handleCancel}
                            className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                            Cancelar
                        </button>
                    </div>
                )}
            </div>

            <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
                <div className="space-y-4">
                    <div className="flex flex-col space-y-2">
                        <label className="font-semibold">Nombre completo</label>
                        {editing ? (
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={editForm.first_name}
                                    onChange={(e) => setEditForm({...editForm, first_name: e.target.value})}
                                    placeholder="Nombre"
                                    className="px-3 py-2 border rounded-md w-full"
                                />
                                <input
                                    type="text"
                                    value={editForm.last_name}
                                    onChange={(e) => setEditForm({...editForm, last_name: e.target.value})}
                                    placeholder="Apellido"
                                    className="px-3 py-2 border rounded-md w-full"
                                />
                            </div>
                        ) : (
                            <p>{userData.first_name} {userData.last_name}</p>
                        )}
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="font-semibold">Correo electrónico</label>
                        <p>{userData.email}</p>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="font-semibold">Teléfono</label>
                        {editing ? (
                            <input
                                type="text"
                                value={editForm.telephone}
                                onChange={(e) => setEditForm({...editForm, telephone: e.target.value})}
                                placeholder="Teléfono"
                                className="px-3 py-2 border rounded-md w-full"
                            />
                        ) : (
                            <p>{userData.telephone}</p>
                        )}
                    </div>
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