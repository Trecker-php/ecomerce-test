import { ChatBubbleLeftRightIcon, LightBulbIcon, PhoneIcon, QuestionMarkCircleIcon } from "@heroicons/react/24/solid";

export default function informativa() {
    return (
        <div className="py-10 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center text-acuario-gray mb-10">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">¿En que podemos ayudarte?</h1>
                <br />
                <h2 className="text-xl">Encuentra respuestas rapidas o contactanos directamente</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-acuario-white shadow-lg rounded-lg p-6 transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl" >
                    <div className="flex items-center gap-2 mb-2">
                        <QuestionMarkCircleIcon className="w-6 h-6" />
                        <h2 className="font-bold sm:text-lg text-acuario-gray"> Preguntas Frecuentes </h2>
                    </div>
                    <p className="font-semibold text-sm sm:text-base">Resuelve tus dudas al instante.</p>
                </div>
                <div className="bg-acuario-white shadow-lg rounded-lg p-6 transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl" >
                    <div className="flex items-center gap-2 mb-2">
                        <ChatBubbleLeftRightIcon className="w-6 h-6" />
                        <h2 className="font-bold sm:text-lg text-acuario-gray"> Chat en Vivo </h2>
                    </div>
                    <p className="font-semibold text-sm sm:text-base">Habla con un asesor ahora mismo.</p>
                </div>
                <div className="bg-acuario-white shadow-lg rounded-lg p-6 transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl" >
                    <div className="flex items-center gap-2 mb-2">
                        <LightBulbIcon className="w-6 h-6" />
                        <h2 className="font-bold sm:text-lg text-acuario-gray"> Sugerencias </h2>
                    </div>
                    <p className="font-semibold text-sm sm:text-base">Cuéntanos cómo mejorar.</p>
                </div>
                <div className="bg-acuario-white shadow-lg rounded-lg p-6 transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl" >
                    <div className="flex items-center gap-2 mb-2">
                        <PhoneIcon className="w-6 h-6" />
                        <h2 className="font-bold sm:text-lg text-acuario-gray"> Contáctanos </h2>
                    </div>
                    <p onClick={() => {navigator.clipboard.writeText("871-000-0000"), alert("¡Teléfono copiado!")}}
                        className="font-semibold text-sm sm:text-base cursor-pointer select-none hover:text-acuario-blue transition-colors">
                        Tel: 871-000-0000
                    </p>
                    <p onClick={() => {navigator.clipboard.writeText("desarrollo@pintacuario.mx"), alert("¡Correo copiado!")}}
                        className="font-semibold text-sm sm:text-base cursor-pointer select-none hover:text-acuario-blue transition-colors">
                        Email: desarrollo@pintacuario.mx
                    </p>
                </div>
            </div>
        </div>
    );
}