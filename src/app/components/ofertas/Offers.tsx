import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { DataOffers } from './DataOffers';
import Link from "next/link";

export default function ProductRecommendations() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const prevSlide = () => { scrollContainerRef.current?.scrollBy({ left: -500, behavior: 'smooth', }); };

    const nextSlide = () => { scrollContainerRef.current?.scrollBy({ left: 500, behavior: 'smooth', }); };

    return (
        <div className="w-full py-1">
            <div className="flex flex-col items-center justify-center  mx-auto rounded-2xl max-w-3xl">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-gray-800 leading-tight tracking-tight">Lo que recomendamos</h1>
            </div>
            <br /><br />
            <div className="relative px-0 sm:px-2 md:px-3">
                <div className="flex justify-between items-center">
                    <button onClick={prevSlide} className="hidden sm:flex absolute left-2 top-1/2 transform -translate-y-1/2 rounded-full p-2 bg-white z-50 duration-300 hover:scale-105">
                        <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
                    </button>
                    <div className="flex space-x-4 overflow-x-auto pb-4 items-center hide-scrollbar snap-x snap-mandatory" ref={scrollContainerRef}>
                        {DataOffers.map((product, index) => (
                            <div key={index} className="flex flex-col items-center w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6 flex-shrink-0 px-1 sm:px-2 md:px-3 lg:px-4 cursor-pointer text-center" >
                                <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden mb-2" >
                                    <Link href={`/c/${product.categoria}/industriales/${product.Id}`}>
                                        <img src={product.image} alt={product.ProductName} className="w-full h-full object-cover duration-300 hover:scale-105" style={{ aspectRatio: '1/1' }} />
                                    </Link>
                                </div>
                                <h3 className="font-bold text-sm sm:text-lg text-gray-800">{product.ProductName}</h3>
                                <div className="mt-2">
                                    {product.discount ? (
                                        <div>
                                            <p className="text-sm line-through md:text-md text-red-600">
                                                MXN${product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </p>
                                            <p className="font-bold text-xl md:text-2xl text-gray-800">
                                                MXN${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </p>
                                        </div>
                                    ) : (
                                        <p className="font-bold text-sm text-gray-800">
                                            MXN${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={nextSlide} className="hidden sm:flex absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full p-2 bg-white z-50 duration-300 hover:scale-105">
                        <ChevronRightIcon className="h-6 w-6 text-gray-600" />
                    </button>
                </div>
            </div>
        </div>
    );
}
