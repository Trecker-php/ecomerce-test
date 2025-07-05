import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Slide {
  small: string;
  medium: string;
  large: string;
}

export default function ResponsiveSlider() {
  let ispressed = false;
  const slides: Slide[] = [
    // 1700 x 320
    // 1700 x 500
    { small: "../../assets/C1.jpg", medium: "../../assets/C1.jpg", large: "../../assets/C1.jpg", },
    { small: "../../assets/C2.jpg", medium: "../../assets/C2.jpg", large: "../../assets/C2.jpg", },
    { small: "../../assets/C3.jpg", medium: "../../assets/C3.jpg", large: "../../assets/C3.jpg", },
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const nextSlide = () => { setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length); };

  const prevSlide = () => { setCurrentIndex((prevIndex) => prevIndex === 0 ? slides.length - 1 : prevIndex - 1 ); };

  const nextButtonSlide = () => { ispressed = true; nextSlide(); };

  useEffect(() => { const interval = setInterval(nextSlide, 3500); return () => clearInterval(interval); }, []);

  return (
    <div className="relative overflow-hidden w-full group">
      <div className="flex transition-transform duration-700 ease-in-out w-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }} >
        {slides.map((slide, index) => (
          <picture key={index} className="flex-[0_0_100%] block relative">
            <source srcSet={slide.large} media="(min-width: 1024px)" />
            <source srcSet={slide.medium} media="(min-width: 768px)" />
            <img src={slide.small} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white/100 via-white/20 to-transparent" />
          </picture>
        ))}
      </div>
      <div onClick={prevSlide}
        className="opacity-80 group-hover:opacity-100 hover:scale-110 transition-all absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer z-10">
        &lt;
      </div>
      <div onClick={nextButtonSlide}
        className="opacity-80 group-hover:opacity-100 hover:scale-110 transition-all absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer z-10">
        &gt;
      </div>
    </div>

  );
}