export default function BannerCompra() {
    return (
        <div className="flex flex-col items-center justify-center mx-auto px-4 py-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-gray-800 leading-tight tracking-tight">
                Dale color a tu proyecto<br />
                <span className="bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-transparent">dale vida a tus ideas.</span>
            </h1>
            <p className="mt-6 text-center text-gray-600 text-base sm:text-lg max-w-xl">
                Explora nuestra <span className="font-semibold">amplia gama</span> de pinturas de alta calidad
                para interiores y exteriores, con colores vibrantes que transforman tus espacios.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
                <a href="/c/pinturas/"
                    className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-md transition transform hover:scale-105 active:scale-95 text-center">
                    ¡Comprar ahora!
                </a>
            </div>
        </div>
    );
}