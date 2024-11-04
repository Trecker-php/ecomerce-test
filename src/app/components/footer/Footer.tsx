export default function Footer() {
    return (
        <div className="bg-[#035db8] p-10 md:p-10 grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 gap-10">
            <div className="grid grid-rows-3 gap-6">
                <div>
                    <p className="font-semibold text-lg text-[#fff]">Hola</p>
                    <div className="flex space-x-4 mt-2">
                        <button className="bg-[#e0024d] hover:bg-[#e0024cd1] text-white px-3 py-1 rounded shadow transition duration-200">Encuentranos</button>
                        <button className="bg-[#ff9800] hover:bg-[#ff9900bd] text-white px-3 py-1 rounded shadow transition duration-200">Sobre nosotros</button>
                    </div>
                </div>
                <div>
                    <p className="font-semibold text-lg text-[#fff]">Nuestras Certificaciones</p>
                    <p className="text-[#bfbfbf]">Detalles sobre nuestras certificaciones aquí.</p>
                </div>
                <div>
                    <p className="font-semibold text-lg text-[#fff]">Redes Sociales</p>
                    <div className="flex space-x-4 mt-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded shadow transition duration-200">Facebook</button>
                        <button className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded shadow transition duration-200">Instagram</button>
                    </div>
                </div>
            </div>
            <div>
                <h2 className="text-xl font-bold text-[#fff]">Más Información</h2>
                <p className="font-semibold text-[#fff]">Teléfono: <span className="text-[#bfbfbf]">871-000-0000</span></p>
                <p className="font-semibold text-[#fff]">Email: <span className="text-[#bfbfbf]">desarrollo@pintacuario.mx</span></p>
                <br />
                <h2 className="text-xl font-bold text-[#fff]">Horario</h2>
                <p className="text-[#bfbfbf]">Lunes a Viernes: 9:00 am - 6:00 pm</p>
                <p className="text-[#bfbfbf]">Sábado y Domingo: 9:00 am - 3:00 pm</p>
                <div className="py-3">
                    <button className="bg-[#02b140] hover:bg-[#02b13fab] text-white px-4 py-1 rounded shadow transition duration-200">Productos</button>
                </div>
            </div>
        </div>
    );
}
