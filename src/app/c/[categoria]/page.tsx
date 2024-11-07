'use client'

import { useParams } from 'next/navigation';
import Navbar from "../../components/navbar/Navbar";
import Link from 'next/link';
import { CategoriasDisponiblesData } from './CategoriasDisponiblesData';
import Footer from '@/app/components/footer/Footer';

const CategoriaPage = () => {
    const { categoria } = useParams();
    const categoriaData = CategoriasDisponiblesData.find(c => c.href === `/c/${categoria}`);

    return (
        <div className='bg-[#fff]'>
            <Navbar />
            <div className='container mx-auto px-4 py-8'>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="hidden md:block md:col-span-1 bg-gray-100 p-4">
                        <h2 className="text-xl font-semibold mb-4">Comprar por categoría</h2>
                        {CategoriasDisponiblesData.map((cat) => (
                            <div key={cat.href} className="mb-4">
                                <Link href={cat.href}>
                                    <h3 className="text-lg font-semibold mb-2">{cat.title}</h3>
                                </Link>
                                <ul className="space-y-2">
                                    {cat.subcategories.map((sub) => (
                                        <li key={sub.category} className="text-sm">
                                            <Link href={sub.href} className="hover:underline">
                                                {sub.category}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-3 bg-gray-10 p-4">
                        {categoriaData ? (
                            <>
                                <h2 className="text-2xl font-bold mb-4">{categoriaData.title}</h2>
                                {categoriaData.subcategories.map((subcategory) => (
                                    <div key={subcategory.category} className="mb-8">
                                        <h3 className="text-xl font-semibold mb-4">{subcategory.category}</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                            {subcategory.products.map((product, index) => (
                                                <div key={index} className="text-center">
                                                    <img src={product.img} alt={product.description} className="w-full h-auto mb-2" />
                                                    <p className="text-sm">{product.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </>
                        ) : (
                            <h1 className="text-2xl font-semibold mb-4">No se encontró la categoría: {categoria}</h1>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CategoriaPage;
