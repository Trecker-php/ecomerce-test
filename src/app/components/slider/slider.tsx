import { useState, useEffect, useRef } from "react";
import stylesModule from "./slider.module.css";
import { clear } from "console";


interface Slide {
  small: string;
  medium: string;
  large: string;
}

export default function ResponsiveSlider() {
  const slides: Slide[] = [
    {
      small: "../../assets/banner1-.jpeg",
      medium: "../../assets/banner1-.jpeg",
      large: "../../assets/banner1-.jpeg",
    },
    {
      small: "../../assets/banner2-.jpeg",
      medium: "../../assets/banner2-.jpeg",
      large: "../../assets/banner2-.jpeg",
    },
    {
      small: "../../assets/banner3-.jpeg",
      medium: "../../assets/banner3-.jpeg",
      large: "../../assets/banner3-.jpeg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  let ispressed= false;
  // Avanza al siguiente slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  // Retrocede al slide anterior
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  
  };

  const nextButtonSlide = () => {
    ispressed = true; 
    nextSlide();
  };


  // Cambiar automáticamente cada 5 segundos
  useEffect(() => {
    const interval = setInterval(nextSlide, 3500); // Cambia cada 5 segundos
    console.log("Intervalantes", interval);
/*
    if (ispressed = true) {

      console.log("interval current", interval);
      clearInterval(interval); // Limpia el intervalo si se ha presionado un botón
      ispressed = false; 
      }
      */
    return () => clearInterval(interval); // Limpia el intervalo al desmontar
  }, []);

  return (
    //max-w-full h-auto w-full m-auto relative group"
    <div className="relative overflow-hidden w-full group">
    <div
      className="flex transition-transform duration-700 ease-in-out w-full"
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
    >
      {slides.map((slide, index) => (
        <picture key={index} className="flex-[0_0_100%] block relative">
          <source srcSet={slide.large} media="(min-width: 1024px)" />
          <source srcSet={slide.medium} media="(min-width: 768px)" />
          <img
            src={slide.small}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover block"
          />
        </picture>
      ))}
    </div>

  


      {/* Botón para anterior */}
      <div
      className="opacity-80 group-hover:opacity-100 hover:scale-110 transition-all absolute top-1/2 left-4 
      -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer z-10"
      onClick={prevSlide}>
      &lt;
    </div>

      {/* Botón para siguiente */}
      <div
      className="opacity-80 group-hover:opacity-100 hover:scale-110 transition-all absolute top-1/2 right-4 
      -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer z-10"
      onClick={nextButtonSlide}>
      &gt;
    </div>
  </div>
  );
}
