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

export default AlertModal;