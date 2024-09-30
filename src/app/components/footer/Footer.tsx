export default function Footer() {
    return (
        <div className="bg-gray-200 p-10 md:p-10 grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 gap-10">
            <div className="grid grid-rows-3 gap-6">
                <div>
                    <p className="font-semibold text-lg">Hola</p>
                    <div className="flex space-x-4 mt-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded shadow transition duration-200">Encuentranos</button>
                        <button className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded shadow transition duration-200">Sobre nosotros</button>
                    </div>
                </div>
                <div>
                    <p className="font-semibold text-lg">Nuestras Certificaciones</p>
                    <p className="text-gray-600">Detalles sobre nuestras certificaciones aquí.</p>
                </div>
                <div>
                    <p className="font-semibold text-lg">Redes Sociales</p>
                    <div className="flex space-x-4 mt-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded shadow transition duration-200">Facebook</button>
                        <button className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded shadow transition duration-200">Instagram</button>
                    </div>
                </div>
            </div>
            <div>
                <h2 className="text-xl font-bold">Más Información</h2>
                <p className="font-semibold">Teléfono: <span className="text-gray-700">871-000-0000</span></p>
                <p className="font-semibold">Email: <span className="text-gray-700">desarrollo@pintacuario.mx</span></p>
                <br />
                <h2 className="text-xl font-bold">Horario</h2>
                <p className="text-gray-700">Lunes a Viernes: 9:00 am - 6:00 pm</p>
                <p className="text-gray-700">Sábado y Domingo: 9:00 am - 3:00 pm</p>
                <div className="py-3">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded shadow transition duration-200">Productos</button>
                </div>
            </div>
        </div>
    );
}
