import React from 'react';
import Link from "next/link";
import { CATALOGO } from './DataProducts'




export default function Categories() {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 p-4 sm:p-6 lg:p-10">
            {CATALOGO.map((catalog) => (
                <div key={catalog.title} className="bg-white shadow-md rounded-lg overflow-hidden">
                    <h1 className="text-lg font-bold text-center m-4 sm:m-5">{catalog.title}</h1>

                    <div className="grid grid-cols-2 gap-4 p-4">
                        {catalog.items.map((item) => (
                            <div key={item.description} className="flex flex-col items-center">
                                <img src={item.img[0]} alt={item.description} className="w-24 h-24 sm:w-28 sm:h-28 object-contain mb-2" />
                                <p className="text-center text-sm sm:text-base text-gray-700">{item.description || ''}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center p-4">
                        {catalog.href && (
                            <Link href={catalog.href}>
                                <p className="text-blue-500 hover:underline">Ver más</p>
                            </Link>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
