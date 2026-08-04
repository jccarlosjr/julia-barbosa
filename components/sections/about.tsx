"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

export default function About() {
  const timelineData = [
    {
      year: "Atual",
      title: "Consultora Independente de Marketing",
      icon: Briefcase,
      description: "Depois de acumular experiência em diferentes nichos ao longo dos últimos anos, escolhi trilhar um novo caminho, mais autoral, estratégico e conectado com a essência de cada marca."
    },
    {
      year: "2025 - 2026",
      title: "Head de Marketing",
      icon: Briefcase,
      description: "Responsável pela gestão de contas, condução de diagnósticos estratégicos, definição de planos de marketing e comunicação e liderança de execuções com foco em performance."
    },
    {
      year: "2025",
      title: "Consultora de Marketing",
      icon: Briefcase,
      description: "Atuação voltada para o crescimento da marca e o fortalecimento da operação comercial, com análise de mercado, estudo da concorrência, definição de posicionamento e desenvolvimento de estratégias de comunicação orientadas a resultados."
    },
    {
      year: "2023 - 2025",
      title: "Marketing e Vendas",
      icon: Briefcase,
      description: "Atuação no desenvolvimento de estratégias de marketing, acompanhamento de pós-venda e apoio a campanhas voltadas para geração de demanda."
    },
    {
      year: "2021 - 2023",
      title: "Social Media",
      icon: Briefcase,
      description: "Criação e gestão de conteúdos para redes sociais, apoio à comunicação digital e desenvolvimento de materiais voltados para presença online."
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
                Eu ajudo marcas a saírem do genérico e construírem uma presença digital com intenção.
              </h2>
            </div>

            <p className="text-dark-brown/80 font-light leading-relaxed text-base">
              Sou estrategista digital e atuo na interseção entre conteúdo, posicionamento e
              comunicação. Meu trabalho começa antes da execução: eu questiono, investigo e busco
              entender a essência de cada negócio para transformar ideias soltas em direcionamento
              claro, presença autêntica e comunicação que faça sentido para a marca e para o público.
            </p>
            <p className="text-dark-brown/80 font-light leading-relaxed text-base">
              Acredito que conteúdo não deve existir apenas para preencher calendário. Ele precisa
              traduzir identidade, fortalecer percepção e criar conexão real. Por isso, uno olhar
              estratégico, repertório humano e sensibilidade criativa para construir marcas mais claras,
              coerentes e relevantes no digital.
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
