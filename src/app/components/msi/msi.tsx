import Link from "next/link";
import { useEffect } from "react";

export default function MSI() {
    let token = '';
    useEffect(()=>{
     token = typeof window !== "undefined" ? localStorage.getItem("token") || '' : '';

    })

    return (
        (!token && (
            <div className="bg-acuario-blue overflow-hidden">
                <div className="whitespace-nowrap scroll-left-mid md:scroll-left-fast">
                    <h3 className="text-base font-bold inline-block">
                        ¡Hazte miembro y disfruta de envíos gratis, devoluciones sin costo, meses sin intereses,
                        promociones exclusivas y atención prioritaria para tus compras en línea!
                        <Link href="/i" className="ml-1 inline-block underline underline-offset-4 transition transform hover:-translate-y-0.5 hover:text-yellow-300" >
                            Únete.
                        </Link>
                    </h3>
                </div>
            </div>
        )));
}
