import { useState, useEffect, useRef } from "react";

interface Slide {
  small: string;
  medium: string;
  large: string;
}

export default function ResponsiveSlider() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentIndexRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const slides: Slide[] = [
    // 1700 x 320
    // 1700 x 500
    { small: "../../assets/slider/E1.png", medium: "../../assets/slider/E1.png", large: "../../assets/slider/E1.png", },
    { small: "../../assets/slider/E2.png", medium: "../../assets/slider/E2.png", large: "../../assets/slider/E2.png", },
    { small: "../../assets/slider/E3.png", medium: "../../assets/slider/E3.png", large: "../../assets/slider/E3.png", },
    { small: "../../assets/slider/E4.png", medium: "../../assets/slider/E4.png", large: "../../assets/slider/E4.png", },
  ];

  const nextSlide = () => { setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length); };

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(nextSlide, 3500);
  };

  useEffect(() => {
    resetInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const nextButtonSlide = () => { nextSlide(); resetInterval(); };

  const prevButtonSlide = () => { setCurrentIndex((prevIndex) => prevIndex === 0 ? slides.length - 1 : prevIndex - 1); resetInterval(); };

  return (
    <div className="relative overflow-hidden w-full group">
      <div className="flex transition-transform duration-700 ease-in-out w-full items-center" style={{ transform: `translateX(-${currentIndex * 100}%)` }} >
        {slides.map((slide, index) => (
          <picture key={index} className="flex-[0_0_100%] block relative">
            <source srcSet={slide.large} media="(min-width: 1024px)" />
            <source srcSet={slide.medium} media="(min-width: 768px)" />
            <img src={slide.small} alt={`Slide ${index + 1}`} className="w-full h-full px-60 object-cover" />
            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#f8f4eb] via-white/20 to-transparent" />
          </picture>
        ))}
      </div>
      <div onClick={prevButtonSlide}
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