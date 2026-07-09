"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const testimonials = [
    {
      quote: "A Julia conseguiu sintetizar nossa visão de negócio em uma identidade visual forte e um tom de voz impecável. O rebranding dobrou nossa taxa de atração de novos franqueados.",
      author: "Matheus Rover",
      role: "Fundador, Nômade Café"
    },
    {
      quote: "Trabalhar com a Julia foi um divisor de águas. Ela reorganizou nosso funil de inbound, ajustou nossa comunicação de produto e reduziu drasticamente o CAC que nos impedia de crescer.",
      author: "Ana Carolina Mendes",
      role: "Diretora de Growth, Vértice SaaS"
    },
    {
      quote: "Nossa comunidade orgânica simplesmente explodiu. O engajamento passou de estático para uma legião de embaixadores da marca criando conteúdo espontaneamente todos os dias.",
      author: "Isabela Martins",
      role: "CMO, Bloom Cosméticos"
    }
  ];

  return (
    <section className="py-24 bg-dark-brown text-white relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(138,88,65,0.1),transparent_40%)]" />

      <div className="max-w-4xl mx-auto px-6 relative">
        <div className="text-center mb-12">
          <Quote className="w-12 h-12 text-terracotta mx-auto mb-4 opacity-80" />
          <span className="text-xs font-semibold tracking-wider text-rose-dust uppercase">Depoimentos</span>
          <h2 className="text-3xl font-serif text-white mt-2">O que dizem os parceiros</h2>
        </div>

        {/* Carousel Container */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((item, idx) => (
              <div key={idx} className="flex-[0_0_100%] min-w-0 px-4 text-center">
                <blockquote className="text-lg sm:text-xl font-light text-rose-dust/90 leading-relaxed italic max-w-2xl mx-auto mb-8">
                  "{item.quote}"
                </blockquote>
                <div>
                  <span className="font-serif text-lg font-bold text-white block">
                    {item.author}
                  </span>
                  <span className="text-xs text-rose-dust/60 uppercase tracking-widest mt-1 block">
                    {item.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-center gap-4 mt-10">
          <button
            onClick={scrollPrev}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-rose-dust hover:text-white transition-all"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-rose-dust hover:text-white transition-all"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
