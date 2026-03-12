import { useState, useEffect } from "react";
import images from "../../assets/images";

export default function HeaderCarousel() {

  const slides = [
    {
      image: images.SlideHeader1,
      title1: "TONES OF",
      title2: "ACESSORIES",
      title3: "& AQUARIUM",
      description:
        "Check out all new arrival items!"
    },
    {
      image: images.BuyTips,
      title1: "AMAZING",
      title2: "NEW COLLECTION",
      title3: "ARRIVED",
      description:
        "Discover new guppy varieties with vibrant colors and patterns."
    },
    {
      image: images.SlideHeader3,
      title1: "PREMIUM",
      title2: "GUPPY STORE",
      title3: "ONLINE",
      description:
        "Shop healthy and beautiful guppies for your aquarium."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative w-full h-125 overflow-hidden">

      {/* Image */}
      <img
        src={slides[currentSlide].image}
        alt="header"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex items-center">
        <div className="max-w-6xl mx-auto px-6 text-white">

          <h2 className="text-4xl font-light">
            {slides[currentSlide].title1}
          </h2>

          <h1 className="text-5xl font-bold text-lime-500">
            {slides[currentSlide].title2}
          </h1>

          <h2 className="text-4xl font-light mb-4">
            {slides[currentSlide].title3}
          </h2>

          <div className="w-40 border-b border-white mb-4"></div>

          <p className="max-w-lg text-lg">
            {slides[currentSlide].description}
          </p>

        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              currentSlide === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

    </div>
  );
}