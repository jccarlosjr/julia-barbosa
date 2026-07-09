"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Cases() {
  const casesData = [
    {
      tag: "Branding & Posicionamento",
      title: "Nômade Café",
      subtitle: "Rebranding e diferenciação em mercado saturado",
      image: "/julia-barbosa/nomade-cafe.png",
      problem: "Cafeteria com marca genérica e sem diferenciação em meio a concorrentes multinacionais, resultando em baixo tráfego espontâneo.",
      strategy: "Criação de um posicionamento focado em nômades digitais, redesign completo da identidade visual, desenvolvimento de narrativa de origem e enxoval conceitual de embalagens.",
      results: [
        "+65% reconhecimento de marca em 6 meses",
        "Abertura de 2 novas unidades físicas",
        "Aumento expressivo no ticket médio de consumo"
      ],
      link: "#contact"
    },
    {
      tag: "Growth Marketing",
      title: "Vértice SaaS",
      subtitle: "Escalando funil B2B e reduzindo custo de aquisição",
      image: "/julia-barbosa/vertice-saas.png",
      problem: "Custo de Aquisição de Clientes (CAC) extremamente elevado e funil de conversão de Leads Qualificados (MQLs) quebrado.",
      strategy: "Reestruturação completa do funil de vendas, implementação de testes A/B estruturados em landing pages, automação de nutrição de leads e otimização de tráfego pago.",
      results: [
        "-38% na redução do CAC em 4 meses",
        "+120% Leads Qualificados (MQLs) gerados",
        "Aumento de 15% na taxa de conversão final"
      ],
      link: "#contact"
    },
    {
      tag: "Social Media & Comunidade",
      title: "Bloom Cosméticos",
      subtitle: "Construindo uma comunidade engajada e orgânica",
      image: "/julia-barbosa/bloom-cosmeticos.png",
      problem: "Presença digital fragmentada nas redes sociais com taxas de engajamento abaixo de 1% e baixa fidelização de marca.",
      strategy: "Desenho de calendário editorial baseado em conteúdo nativo e UGC, parcerias ativas com micro-influenciadores e rituais semanais de interação com a comunidade.",
      results: [
        "+210% de engajamento nas plataformas digitais",
        "Crescimento de 50k para 180k seguidores em 8 meses",
        "22% de vendas atribuídas diretamente ao canal orgânico"
      ],
      link: "#contact"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20 space-y-4">
          <span className="text-sm font-semibold tracking-wider text-terracotta uppercase">Cases de Sucesso</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown max-w-xl">
            Projetos reais, resultados mensuráveis.
          </h2>
        </div>

        {/* List of Cases */}
        <div className="space-y-24">
          {casesData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index} 
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image side */}
                <div 
                  className={`lg:col-span-6 w-full ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    whileHover={{ scale: 1.02, rotateX: 3, rotateY: -3, transition: { duration: 0.3 } }}
                    style={{ perspective: 1000 }}
                    className="relative aspect-4/3 rounded-3xl overflow-hidden bg-rose-dust/20 border border-rose-dust/35 shadow-md group cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 600px"
                    />
                    {/* Terracota overlay with results summary */}
                    <div className="absolute inset-0 bg-terracotta/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-white space-y-4">
                      <span className="text-xs tracking-[0.2em] font-mono uppercase text-rose-dust/90">Resultados</span>
                      <h4 className="text-2xl font-serif">{project.results[0]}</h4>
                      <p className="text-xs text-rose-dust/80 font-light max-w-xs">{project.subtitle}</p>
                      <span className="px-4 py-2 bg-white text-dark-brown rounded-full text-xs font-semibold flex items-center gap-1 mt-2 shadow-md">
                        Ver detalhes do Case <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Text side */}
                <div 
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-terracotta bg-rose-dust/30 px-3 py-1 rounded-full">
                      {project.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif text-dark-brown pt-2">{project.title}</h3>
                    <p className="text-sm font-medium text-dark-brown/60 italic">{project.subtitle}</p>
                  </div>

                  {/* Problem & Strategy Details */}
                  <div className="space-y-4 pt-2 border-t border-rose-dust/30">
                    <div>
                      <h4 className="text-xs font-bold text-dark-brown uppercase tracking-wider">O Problema</h4>
                      <p className="text-sm text-dark-brown/85 font-light leading-relaxed mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-dark-brown uppercase tracking-wider">A Estratégia</h4>
                      <p className="text-sm text-dark-brown/85 font-light leading-relaxed mt-1">{project.strategy}</p>
                    </div>
                  </div>

                  {/* Results Bullet points */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-dark-brown uppercase tracking-wider mb-2">Principais Resultados</h4>
                    <div className="grid gap-2">
                      {project.results.map((result, rIdx) => (
                        <div key={rIdx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0" />
                          <span className="text-sm font-semibold text-dark-brown">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
