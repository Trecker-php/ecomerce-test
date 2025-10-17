import { useState } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function Ideas() {

    const catalog = [
        {
            title: "Pintar mi casa", name: "COVER MASTER ACRILICA",
            content: "Pintura acrílica Premium para interiores y exteriores, con tecnología antihongos y acabado fino, ideal para muros, plafones y yeso.\n\n - logo leed\n - Antibacterial\n - Máximo rendimiento\n - Libre de plomo",
            img: ["/assets/xxx/kitchen.webp", "/assets/1000x1000/master_galon_1000.webp", "MASTER®"],
            link: "/tag/HOGAR"
        },
        {
            title: "Proteger mi techo", name: "SELLAMURO 501",
            content: "Sellador que bloquea porosidad y prolonga la vida del acabado, ideal para superficies que necesitan mantenimiento o repintado.\n\n - Lavable\n - Exterior / Interior\n - Proporciona mayor rendimiento a los acabados",
            img: ["/assets/xxx/bedroom.jpeg", "/assets/1000x1000/501_galon_1000.webp", "SELLAMURO 501®"],
            link: "/tag/TECHO"
        },
        {
            title: "Renovar mis muebles", name: "C-PRICE VINILICA",
            content: "Pintura acrílica mate, económica y de buen rendimiento.\n\n - No mancha\n - Cubre al secar\n - Buen rendimiento",
            img: ["/assets/xxx/livingroom.jpeg", "/assets/1000x1000/price_galon_1000.webp", "COLOR PRICE®"],
        },
        {
            title: "Equipar mi taller", name: "ACUACOVER VINILICA",
            content: "Pintura vinil acrílica mate de buena cobertura, ideal para yeso, mampostería, concreto, tabla roca, block y madera.\n\n - Lavable\n - Cubre más\n - Rinde más",
            img: ["/assets/xxx/fachada.webp", "/assets/1000x1000/acuacover_galon_1000.webp", "ACUA COVER®"],
        },
        {
            title: "Soluciones automotrices", name: "MIL",
            content: "Pintura acrílica eco-friendly de última generación, con alta cobertura y fácil aplicación, ideal para construcciones grandes. Disimula imperfecciones y ofrece gran durabilidad.\n\n - Antibacterial\n - Excelente para grandes obras y construcciones\n - Libre de plomo",
            img: ["/assets/xxx/yard.webp", "/assets/1000x1000/mil_litro_1000.webp", "MIL®"],
        },
        {
            title: "Soluciones para construcción", name: "CLASSIC VINILICA",
            content: "Pintura acrílica mate de última generación, sin plomo y eco-friendly, ideal para resaltar espacios en cemento, yeso, ladrillo y madera.\n\n - Ecológica\n - Mayor lavabilidad\n - Duración inigualable.",
            img: ["/assets/xxx/wood.webp", "/assets/1000x1000/classic_galon_1000.webp", "CLASSIC®"],
        },
    ];
    const [room, setRoom] = useState(catalog[0]);
    var [select, setSelect] = useState(catalog[0].title);
//md:mx-40
    return (
        <div id="ideas" className="bg-white rounded-xl shadow-lg grid grid-cols-[auto_2fr] md:grid-cols-[auto_1fr_1fr] max-w-[100rem]  grid-rows-[auto_auto] gap-4 my-10 mx-4 md:mx-10 md:h-[40rem]">
            <div className="col-span-2 md:row-start-1 flex items-center justify-center mt-4 md:mt-6">
                <h2 className="text-2xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent leading-none">
                    ¿Que estás buscando?
                </h2>
            </div>

            <div className="md:row-start-2 flex flex-col justify-center w-36 md:w-64">
                {catalog.map((item, index) => (
                    <button key={index} onClick={() => { setRoom(item); setSelect(item.title); }}
                        className={`md:text-3xl font-extrabold text-gray-800 leading-tight tracking-tight
                            transition-transform duration-300 hover:scale-105 text-right py-2 px-2`}>
                        {item.title}{select === item.title && <ChevronRightIcon className="inline-block w-4 h-4 md:w-8 md:h-8 ml-2" />}
                    </button>
                ))}
            </div>

            <div className="md:row-start-2 flex flex-col-reverse md:flex-row justify-center items-center h-[46rem] md:h-[29rem] overflow-hidden">
                <div className="flex flex-col items-center shrink-0">
                    <Link href={`/MASTER/${room.name}`}>
                        <img src={room.img[1]} alt={room.title} className="transition-transform duration-300 hover:scale-105 | w-72 h-72 object-contain mt-2 md:mt-0" />
                    </Link>
                    <Link rel="stylesheet" href={`${room.link}`} >
                        <button className="btn-rounded btn-blue py-2 px-4">Ver más</button>
                    </Link>
                </div>
                <p className="text-gray-600 text-base max-w-xl whitespace-pre-line leading-relaxed text-center">
                    <span className="text-xl font-extrabold text-gray-800">{room.img[2]}</span><br />{room.content}
                </p>
            </div>

            <div className="hidden md:flex md:row-start-1 md:row-span-2 items-center justify-center">
                <img src={room.img[0]} alt={room.title} className="h-full object-cover rounded-xl" />
            </div>

        </div>
    );
}