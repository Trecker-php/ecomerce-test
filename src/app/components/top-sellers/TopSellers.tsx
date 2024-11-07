import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { TOP_SELLERS } from './DataTopSellers';

export default function TrendingClassics() {
  const [startIndex, setStartIndex] = useState(0);

  const nextProduct = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % TOP_SELLERS.length);
  };

  const prevProduct = () => {
    setStartIndex((prevIndex) =>
      prevIndex === 0 ? TOP_SELLERS.length - 1 : prevIndex - 1
    );
  };

  const getVisibleProducts = () => {
    const visibleProducts = [];
    for (let i = -1; i < 6; i++) {
      const index = (startIndex + i + TOP_SELLERS.length) % TOP_SELLERS.length;
      visibleProducts.push(TOP_SELLERS[index]);
    }
    return visibleProducts;
  };

  return (
    <div className="w-full py-8  shadow-md rounded-lg overflow-hidden bg-[#FFFFFF]">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-[#000]"> Los favoritos </h1>
      <div className="relative w-full overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${100 / 7}%)` }}
        >
          {getVisibleProducts().map((product, index) => (
            <div key={index} className="w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6 flex-shrink-0 px-1">
                <div
                  className={`aspect-w-1 aspect-h-1 ${
                    index % 2 === 0 ? 'bg-[#1581f4]' : 'bg-[#fff]'
                  } rounded-full overflow-hidden mb-2`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    style={{ aspectRatio: '1/1' }}
                  />
                </div>
              <h3 className="font-bold text-sm sm:text-lg text-center text-[#000]">{product.name}</h3>
            </div>
          ))}
        </div>
        <button
          onClick={prevProduct}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10"
        >
          <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
        </button>
        <button
          onClick={nextProduct}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md z-10"
        >
          <ChevronRightIcon className="h-6 w-6 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
