"use client";

import { motion } from "framer-motion";
import { Search, Compass, Cpu, Gauge, BarChart3 } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      icon: Search,
      title: "Diagnóstico",
      description: "Análise profunda do momento atual do negócio, concorrência, canais ativos e identificação de gargalos."
    },
    {
      num: "02",
      icon: Compass,
      title: "Estratégia",
      description: "Construção do plano de posicionamento único da marca, funis de conversão e definição de canais chave."
    },
    {
      num: "03",
      icon: Cpu,
      title: "Execução",
      description: "Desenvolvimento da identidade visual, campanhas de growth e rituais de produção de conteúdo nativo."
    },
    {
      num: "04",
      icon: Gauge,
      title: "Otimização",
      description: "Análise diária de dados, testes A/B de canais, criativos e páginas para maximizar o retorno financeiro."
    },
    {
      num: "05",
      icon: BarChart3,
      title: "Resultados",
      description: "Relatórios transparentes conectando branding e growth com faturamento e crescimento da comunidade."
    }
  ];

  return (
    <section id="process" className="py-24 bg-rose-dust/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-sm font-semibold tracking-wider text-terracotta uppercase">Metodologia</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown">
            Como funciona nossa parceria
          </h2>
          <p className="text-dark-brown/70 font-light text-base">
            Um processo claro e estruturado para tirar as ideias do papel e convertê-las em faturamento constante.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Central Line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-rose-dust/60 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-3xl border border-rose-dust/40 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-3xl font-serif font-bold text-rose-dust">
                        {step.num}
                      </span>
                      <div className="p-3 bg-rose-dust/30 rounded-xl text-terracotta">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-dark-brown mb-2">{step.title}</h3>
                    <p className="text-xs text-dark-brown/70 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
