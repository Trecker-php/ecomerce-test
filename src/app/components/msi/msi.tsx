import Link from "next/link";
import '../../../styles/globals.css';

export default function MSI() {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") || '' : '';

    return (
        (!token && (
            <>
                <div className="bg-[#1581f4] overflow-hidden">
                    <div className="whitespace-nowrap scroll-left-slow">
                        <h3 className="text-base font-bold text-[#fff] inline-block">
                            ¡Hazte miembro y disfruta de envíos gratis, devoluciones sin costo, meses sin intereses,
                            promociones exclusivas y atención prioritaria para tus compras en línea!
                            <Link href="/i" className="ml-1 inline-block underline underline-offset-4 transition transform hover:-translate-y-0.5 hover:text-yellow-300" >
                                Únete.
                            </Link>
                        </h3>
                    </div>
                </div>
            </>
        )));
}
