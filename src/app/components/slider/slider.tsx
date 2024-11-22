import { useState, useEffect } from "react";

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

  // Cambiar automáticamente cada 5 segundos
  useEffect(() => {
    const interval = setInterval(nextSlide, 3500); // Cambia cada 5 segundos
    return () => clearInterval(interval); // Limpia el intervalo al desmontar
  }, []);

  return (
    <div className="max-w-full h-auto w-full m-auto relative group">
      {/* Elemento Picture para imágenes responsivas */}
      <picture>
        {/* Imagen grande para pantallas grandes */}
        <source srcSet={slides[currentIndex].large} media="(min-width: 1024px)" />
        {/* Imagen mediana para pantallas medianas */}
        <source srcSet={slides[currentIndex].medium} media="(min-width: 768px)" />
        {/* Imagen pequeña para pantallas pequeñas */}
        <img
          src={slides[currentIndex].small}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-auto object-cover"
        />
      </picture>

      {/* Botón para anterior */}
      <div
        className="hidden group-hover:block absolute top-[50%] left-5 -translate-y-1/2 bg-black/20 p-2 rounded-full cursor-pointer text-white"
        onClick={prevSlide}
      >
        &lt;
      </div>

      {/* Botón para siguiente */}
      <div
        className="hidden group-hover:block absolute top-[50%] right-5 -translate-y-1/2 bg-black/20 p-2 rounded-full cursor-pointer text-white"
        onClick={nextSlide}
      >
        &gt;
      </div>
    </div>
  );
}
