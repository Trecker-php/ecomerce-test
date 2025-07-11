import Link from "next/link";

const socialLinks = [
    { href: 'https://www.facebook.com/PinturasAcuarioDelNorte/?locale=es_LA', ico: "/assets/facebook.png", label: "Facebook" },
    { href: 'https://www.instagram.com/pinturasacuariodelnorte?igsh=MWd3OXhycDJ0MXh0NA==', ico: "/assets/instagram.png", label: "Instagram" },
    { href: 'https://www.tiktok.com/@pinturasacuariodelnorte?_t=ZM-8xt8yKj2vw8&_r=1', ico: "/assets/tiktok.png", label: "Tiktok" },
];

export default function Footer() {
    return (
        <div className="bg-acuario-blue py-10">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 items-start">
                <div className="flex justify-center md:justify-start">
                    <Link href="/" passHref>
                        <img src="/assets/favicon_2.png" alt="Logo Acuario" className="w-[615px] h-[165px] object-contain transition-transform duration-200 hover:scale-105" />
                    </Link>
                </div>
                <div className="space-y-4 justify-center md:justify-start">
                    <div>
                        <h3 className="font-semibold text-lg">Nuestras Certificaciones</h3>
                        <p className="text-sm">Detalles sobre nuestras certificaciones aquí.</p>
                    </div>
                    <div>
                        <span className="text-sm font-semibold">Síguenos en:</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {socialLinks.map(({ href, ico, label }, i) => (
                                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow transition-transform duration-300 hover:scale-110">
                                    <img src={ico} alt={label} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-bold">Contáctanos</h2>
                    <p onClick={() => {navigator.clipboard.writeText("871-000-0000"), alert("¡Teléfono copiado!")}} className="text-sm">Tel: 871-000-0000</p>
                    <p onClick={() => {navigator.clipboard.writeText("desarrollo@pintacuario.mx"), alert("¡Correo copiado!")}} className="text-sm">Email: desarrollo@pintacuario.mx</p>
                </div>
                <div className="space-y-4">
                    <div className="space-y-1">
                        <h2 className="text-xl font-bold">Horario</h2>
                        <p className="text-sm">Lun-Vie: 9:00 am - 6:00 pm</p>
                        <p className="text-sm">Sáb-Dom: 9:00 am - 3:00 pm</p>
                    </div>
                    <Link href="https://acuariopinturas.com/acerca-de/" passHref>
                        <br />
                        <button className="inline-flex items-center justify-center w-full py-2 rounded-lg bg-acuario-white shadow transition-transform duration-300 hover:scale-105 hover:shadow-md font-semibold">
                            Nosotros
                        </button>
                    </Link>
                </div>
            </div>
            <br />
        </div>
    );
}

