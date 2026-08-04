"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const photos = [
  { id: 1, src: "/julia-barbosa/fotos/1.jpeg", alt: "Galeria Julia Barbosa 1" },
  { id: 2, src: "/julia-barbosa/fotos/2.jpeg", alt: "Galeria Julia Barbosa 2" },
  { id: 3, src: "/julia-barbosa/fotos/3.jpeg", alt: "Galeria Julia Barbosa 3" },
  { id: 4, src: "/julia-barbosa/fotos/4.jpeg", alt: "Galeria Julia Barbosa 4" },
  { id: 5, src: "/julia-barbosa/fotos/5.jpeg", alt: "Galeria Julia Barbosa 5" },
  { id: 6, src: "/julia-barbosa/fotos/6.jpeg", alt: "Galeria Julia Barbosa 6" },
  { id: 7, src: "/julia-barbosa/fotos/7.jpeg", alt: "Galeria Julia Barbosa 7" },
  { id: 8, src: "/julia-barbosa/fotos/8.jpeg", alt: "Galeria Julia Barbosa 8" },
  { id: 9, src: "/julia-barbosa/fotos/9.jpeg", alt: "Galeria Julia Barbosa 9" },
  { id: 10, src: "/julia-barbosa/fotos/10.jpeg", alt: "Galeria Julia Barbosa 10" },
];

export default function Photos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, []);

  // Automatic slideshow interval
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Helper to get visible photos (3 items: prev, current, next)
  const getVisiblePhotos = () => {
    const total = photos.length;
    const prev = (currentIndex - 1 + total) % total;
    const current = currentIndex;
    const next = (currentIndex + 1) % total;
    return [
      { photo: photos[prev], position: "left" },
      { photo: photos[current], position: "center" },
      { photo: photos[next], position: "right" },
    ];
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-sm font-semibold tracking-wider text-terracotta uppercase block">
            Galeria
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown">
            Bastidores & Momentos
          </h2>
          <p className="text-dark-brown/70 font-light text-base">
            Um olhar atento aos detalhes e ao ambiente de trabalho que dá vida às estratégias.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Desktop & Tablet Multi-Card View / Mobile Focused View */}
          <div className="relative h-[380px] sm:h-[480px] md:h-[540px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout">
              {getVisiblePhotos().map(({ photo, position }) => {
                const isCenter = position === "center";
                const isLeft = position === "left";

                return (
                  <motion.div
                    key={`${photo.id}-${position}`}
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                      x: isLeft ? -300 : position === "right" ? 300 : 0,
                    }}
                    animate={{
                      opacity: isCenter ? 1 : 0.5,
                      scale: isCenter ? 1 : 0.82,
                      x: isLeft ? "-65%" : position === "right" ? "65%" : "0%",
                      zIndex: isCenter ? 20 : 10,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.7,
                      x: isLeft ? -400 : 400,
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                    onClick={() => {
                      if (isLeft) prevSlide();
                      if (position === "right") nextSlide();
                    }}
                    className={`absolute w-[85%] sm:w-[60%] md:w-[48%] h-full rounded-3xl overflow-hidden shadow-xl border border-rose-dust/30 cursor-pointer ${
                      !isCenter ? "hidden sm:block" : ""
                    }`}
                  >
                    <div className="relative w-full h-full group">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 48vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority={isCenter}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 max-w-xs mx-auto">
            <button
              onClick={prevSlide}
              aria-label="Foto anterior"
              className="p-3 rounded-full bg-rose-dust/20 hover:bg-rose-dust/50 text-dark-brown transition-all hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir para foto ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-terracotta"
                      : "w-2.5 bg-rose-dust/40 hover:bg-rose-dust"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Próxima foto"
              className="p-3 rounded-full bg-rose-dust/20 hover:bg-rose-dust/50 text-dark-brown transition-all hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
