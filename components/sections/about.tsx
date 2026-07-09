"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

export default function About() {
  const timelineData = [
    {
      year: "2024 - Presente",
      title: "Consultora Independente de Branding & Growth",
      company: "Projetos Globais",
      icon: Briefcase,
      description: "Ajudando startups e marcas de alto padrão a encontrarem seu tom e escalarem canais de aquisição de forma sustentável."
    },
    {
      year: "2022 - 2024",
      title: "Head of Growth & Social Media",
      company: "Scale Agência de Performance",
      icon: Briefcase,
      description: "Liderança de equipe criativa e de performance, responsável pela otimização de funis e estratégias orgânicas de conteúdo viral."
    },
    {
      year: "2020 - 2022",
      title: "Especialista em Estratégia de Branding",
      company: "Vanguard Studio",
      icon: Briefcase,
      description: "Desenvolvimento de posicionamento estratégico de marca, tom de voz, design conceitual e manual de marca para mais de 25 clientes."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Beautiful Frame with Image */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-80 h-[420px] sm:w-[350px] sm:h-[460px]">
              {/* Background solid decoration */}
              <div className="absolute -inset-4 bg-rose-dust/70 rounded-2xl -rotate-3" />
              <div className="absolute -inset-4 border-2 border-dashed border-terracotta/40 rounded-2xl rotate-2" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/julia-barbosa/julia-barbosa-portrait-v2.png"
                  alt="Julia Barbosa - Especialista em Branding e Growth"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right: Storytelling & Timeline */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <div>
              <span className="text-sm font-semibold tracking-wider text-terracotta uppercase block mb-2">Sobre Mim</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown leading-tight">
                Eu ajudo marcas a ocuparem o espaço que merecem no mercado.
              </h2>
            </div>

            <p className="text-dark-brown/80 font-light leading-relaxed text-base">
              Com mais de 6 anos de experiência atuando na intersecção entre o <strong>design de marca (Branding)</strong>, a <strong>performance (Growth Marketing)</strong> e a <strong>relevância social (Social Media)</strong>, eu crio conexões genuínas que se convertem em receita. Acredito que a identidade visual atrai, a estratégia de growth escala e as redes sociais engajam a longo prazo.
            </p>

            {/* Timeline */}
            <div className="space-y-6 pt-4">
              <h3 className="text-lg font-serif text-dark-brown border-b border-rose-dust/80 pb-2">Minha Trajetória</h3>
              <div className="space-y-6">
                {timelineData.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-2 bg-rose-dust/50 rounded-xl text-terracotta shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-terracotta bg-rose-dust/35 px-2.5 py-0.5 rounded-full">
                          {item.year}
                        </span>
                        <span className="text-sm font-bold text-dark-brown">{item.title}</span>
                      </div>
                      <span className="text-xs text-dark-brown/60 block mt-0.5">{item.company}</span>
                      <p className="text-xs text-dark-brown/70 mt-1 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
