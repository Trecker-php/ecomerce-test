import { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { DataOffers } from './DataOffers';

export default function ProductRecommendations() {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [itemsPerPage, setItemsPerPage] = useState<number>(4);

    // Ajustar itemsPerPage dinámicamente según el tamaño de la pantalla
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

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 2000); 

        return () => clearInterval(interval); 
    }, [currentIndex, itemsPerPage]);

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
        <div className="w-full max-w-100% mx-auto p-4 bg-[#1581f4db]">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center p-2 text-[#fff]">Lo que recomendamos</h1>
            <div className="relative">
                <div className="flex justify-between items-center">
                    <ChevronLeftIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 cursor-pointer" onClick={prevSlide} />
                    <div className="flex space-x-4 overflow-x-auto pb-4">
                        {DataOffers.slice(currentIndex, currentIndex + itemsPerPage).map((product, index) => (
                            <div key={index} onClick={() => goToSlide((currentIndex + index) % DataOffers.length)} className="flex flex-col items-center w-36 sm:w-48">
                                {product.discount && (
                                    <span className="bg-orange-400 text-white px-2 py-1 text-xs rounded-full mt-1">
                                        -{product.discount}%
                                    </span>
                                )}
                                <img src={product.image} alt={product.ProductName} className="w-full h-full sm:w-full sm:h-full object-cover" style={{aspectRatio: '1/1'}} />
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
                    <ChevronRightIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 cursor-pointer" onClick={nextSlide} />
                </div>
            </div>
        </div>
    );
}
