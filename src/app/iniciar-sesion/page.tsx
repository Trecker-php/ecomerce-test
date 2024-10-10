import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="flex flex-col items-center min-h-screen bg-white p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center space-x-4 mb-8">
                    <img src="/assets/logo-acuario.png" alt="Logo de pinturas acuario del norte" width='200' height='24' />
                </div>

                <h2 className="text-2xl font-bold text-center mb-6">
                    Introduce tu dirección de correo electrónico para unirte o iniciar sesión.
                </h2>

                <div className="flex items-center justify-between mb-4">
                    <span>México</span>
                </div>

                <input
                    type="email"
                    placeholder="Correo electrónico"
                    className="w-full p-3 border border-gray-300 rounded mb-4"
                />

                <Link href="/iniciar-sesion/registrarse">
                    <button className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 transition duration-300 mb-4">
                        Continuar
                    </button>
                </Link>

                <Link href="/">
                    <button className="w-full bg-gray-300 text-black py-3 rounded font-bold hover:bg-gray-400 transition duration-300">
                        Volver
                    </button>
                </Link>
            </div>
        </div>
    );
}