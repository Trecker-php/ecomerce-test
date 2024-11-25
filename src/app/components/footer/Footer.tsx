import Link from "next/link";

export default function Footer() {
    return (
        <div className="bg-[#035db8] py-10">
            <div className="container mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {/* Sección 1 */}
                <div className="space-y-6">
                    <div>
                        <p className="font-semibold text-lg text-white">Hola</p>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <button className="bg-[#e0024d] hover:bg-[#e0024cd1] text-white px-4 py-2 rounded shadow transition duration-200">
                                Encuéntranos
                            </button>
                            <button className="bg-[#ff9800] hover:bg-[#ff9900bd] text-white px-4 py-2 rounded shadow transition duration-200">
                                Sobre nosotros
                            </button>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-lg text-white">Nuestras Certificaciones</p>
                        <p className="text-[#bfbfbf]">Detalles sobre nuestras certificaciones aquí.</p>
                    </div>
                    <div>
                        <p className="font-semibold text-lg text-white">Redes Sociales</p>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <Link href="https://www.facebook.com/PinturasAcuarioDelNorte/?locale=es_LA" target="_blank"
                                rel="noopener noreferrer">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow transition duration-200">
                                    Facebook
                                </button>
                            </Link>

                            <button className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded shadow transition duration-200">
                                Instagram
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sección 2 */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-white">Más Información</h2>
                    <p className="font-semibold text-white">
                        Teléfono: <span className="text-[#bfbfbf]">871-000-0000</span>
                    </p>
                    <p className="font-semibold text-white">
                        Email: <span className="text-[#bfbfbf]">desarrollo@pintacuario.mx</span>
                    </p>
                    <div className="pt-6">
                        <button className="bg-[#02b140] hover:bg-[#02b13fab] text-white px-4 py-2 rounded shadow transition duration-200">
                            Productos
                        </button>
                    </div>
                </div>

                {/* Sección 3 */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-white">Horario</h2>
                    <p className="text-[#bfbfbf]">Lunes a Viernes: 9:00 am - 6:00 pm</p>
                    <p className="text-[#bfbfbf]">Sábado y Domingo: 9:00 am - 3:00 pm</p>
                </div>
            </div>
        </div>
    );
}
