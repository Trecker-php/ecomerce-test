import { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { DataOffers } from './DataOffers';
import Link from "next/link";

export default function ProductRecommendations() {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [itemsPerPage, setItemsPerPage] = useState<number>(4);

    // Ajustar itemsPerPage dinámicamente según el tamaño de la pantalla
    /*
    useEffect(() => {
        const updateItemsPerPage = () => {
            if (window.innerWidth < 640) {
                setItemsPerPage(1);
            } else if (window.innerWidth < 768) {
                setItemsPerPage(2);
            } else if (window.innerWidth < 1024) {
                setItemsPerPage(3);
            } else {
                setItemsPerPage(4);
            }
        };

        updateItemsPerPage();
        window.addEventListener('resize', updateItemsPerPage);

        return () => window.removeEventListener('resize', updateItemsPerPage);
    }, []);
    */

        /*
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 2000);
        
        return () => clearInterval(interval);
    }, [currentIndex, itemsPerPage]);
        */
    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? Math.max(DataOffers.length - itemsPerPage, 0) : currentIndex - itemsPerPage;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex >= DataOffers.length - itemsPerPage;
        const newIndex = isLastSlide ? 0 : currentIndex + itemsPerPage;
        setCurrentIndex(newIndex);
    };

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
        console.log(slideIndex);
    };

    return (
        <div className="w-full py-8 shadow-md rounded-lg overflow-hidden bg-[#1581f4db]">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center p-2 text-[#fff]">Lo que recomendamos</h1>
            <div className="relative">
                <div className="flex justify-between items-center">
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10"
                    >
                        <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
                    </button>
                    <div className="flex space-x-4 overflow-x-auto pb-4 items-center ">
                        {/* {DataOffers(currentIndex, currentIndex + itemsPerPage).map((product, index) => ( */}
                        {DataOffers.map((product, index) => (
                            <div key={index} onClick={() => goToSlide((currentIndex + index) % DataOffers.length)} className="flex flex-col items-center w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6
                            flex-shrink-0 px-1 sm:px-2 md:px-3 lg:px-4 cursor-pointer" 
                            > 
                                {product.discount && (
                                    <span className="bg-[#FF0000] text-[#fff] font-bold px-3 py-2 text-xs rounded-full mt-1">
                                        -{product.discount}%
                                    </span>
                                )}  
                                <div
                                    className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden mb-2 bg-gray-200 `}
                                >
                                    <Link href={`/c/${product.categoria}/industriales/${product.Id}`}>
                                    <img
                                        src={product.image} alt={product.ProductName}
                                        className="w-full h-full object-cover"
                                        style={{ aspectRatio: '1/1' }}
                                    />
                                    </Link>
                                    
                                </div>

                                <h3 className="font-bold text-sm sm:text-lg text-[#fff]">{product.ProductName}</h3>
                                <p className="text-xs sm:text-sm text-[#ebe7e7]">{product.model}</p>
                                <div className="mt-2">
                                    {
                                        product.discount ? (
                                            <div className="flex items-center space-x-2">
                                                <p className="text-xs sm:text-sm line-through text-[#ebe7e7]">MXN${product.originalPrice}</p>
                                                <p className="font-bold text-sm sm:text-lg text-[#f7f1f1]">MXN${product.price}</p>
                                            </div>
                                        ) : (
                                            <p className="font-bold text-sm sm:text-lg">MXN${product.price}</p>
                                        )
                                    }
                                </div>
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10"
                    >
                        <ChevronRightIcon className="h-6 w-6 text-gray-600" />
                    </button>
                </div>
            </div>
        </div>
    );
}
