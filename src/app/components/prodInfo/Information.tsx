interface Product {
    use: string;
    prep: string;
    apli: string;
}
export default function ProductInfo({ prod }: { prod: Product }) {
    return (
        <div className="flex flex-wrap justify-center items-start gap-6 my-14 mx-4 md:mx-40 text-center">
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg w-full md:w-[32%]">
                <div className="p-6">
                    <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent leading-tight mb-4">
                        Usos y Propiedades
                    </h2>
                    <p className="text-gray-700 text-sm leading-relaxed">{prod.use}</p>
                </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg w-full md:w-[32%]">
                <div className="p-6">
                    <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent leading-tight mb-4">
                        Preparación de superficie
                    </h2>
                    <p className="text-gray-700 text-sm leading-relaxed">{prod.prep}</p>
                </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg w-full md:w-[32%]">
                <div className="p-6">
                    <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent leading-tight mb-4">
                        Aplicación
                    </h2>
                    <p className="text-gray-700 text-sm leading-relaxed">{prod.apli}</p>
                </div>
            </div>
        </div>
    );
}