import React, { useState } from 'react';
import Link from "next/link";
import { div } from 'framer-motion/client';

export default function Categories() {
    const catalog = [
        { src: "../assets/catalog/vinilicas.png", title: "Vinílicas", href: "/c/pinturas/hogar" },
        { src: "../assets/catalog/esmaltes.png", title: "Esmaltes", href: "/c/pinturas/metal" }, //++
        { src: "../assets/catalog/aerosol.png", title: "Aerosoles", href: "/c/pinturas/metal" },
        { src: "../assets/catalog/impermeabilizantes.png", title: "Impermeabilizantes", href: "/c/pinturas/metal" }, //++
        { src: "../assets/catalog/automotriz.png", title: "Línea Automotiva", href: "/c/pinturas/automotrices" },
        { src: "../assets/catalog/madera.png", title: "Línea Maderas", href: "/c/pinturas/madera" },
        { src: "../assets/catalog/industrial.png", title: "Línea Industrial", href: "/c/pinturas/industriales" },
        { src: "../assets/catalog/tool.png", title: "Alto Desempeño", href: "/c/pinturas/metal" }, //++
    ]

    return (
        <div className="py-[50px] grid grid-cols-2 md:grid-cols-4 gap-6 p-4 max-w-7xl mx-auto">
            {catalog.map((item, idx) => (
                <Link key={idx} href={item.href}>
                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md duration-200 flex flex-col cursor-pointer">
                        <img src={item.src} alt={item.title} className="w-full h-40 object-cover duration-300 hover:scale-105" />
                        <h2 className="text-lg font-semibold text-center text-gray-800 my-4 px-4">{item.title}</h2>
                    </div>
                </Link>
            ))}
        </div>
    );
}