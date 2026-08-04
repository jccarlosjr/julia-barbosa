"use client";

import { motion } from "framer-motion";
import { Sparkles, Compass, Handshake, CircleGaugeIcon, RefreshCcw } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      icon: Compass,
      title: "Bússola Estratégica",
      description: "Tudo começa com direção. Antes de qualquer criação, analiso o momento da marca, o que ela precisa comunicar e para quem ela precisa falar"
    },
    {
      num: "02",
      icon: Sparkles,
      title: "Tradução da Essência",
      description: "Investigo o que torna o negócio único e transformo isso em uma narrativa autêntica, humana e alinhada ao mercado."
    },
    {
      num: "03",
      icon: RefreshCcw,
      title: "Alinhamento Consultivo",
      description: "Validamos juntos o caminho mais estratégico, para que cada entrega tenha propósito, coerência e intenção comercial."
    },
    {
      num: "04",
      icon: CircleGaugeIcon,
      title: "Execução Intencional",
      description: "Crio conteúdos, campanhas e materiais com linguagem profissional, personalização e foco total na mensagem certa."
    },
    {
      num: "05",
      icon: Handshake,
      title: "Evolução Contínua",
      description: "Acompanho os resultados, ajusto a rota e mantenho a comunicação em movimento para fortalecer presença e gerar crescimento."
    }
  ];

  return (
    <section id="process" className="py-24 bg-rose-dust/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-sm font-semibold tracking-wider text-terracotta uppercase">Metodologia Luar</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown">
            Como funciona nossa parceria
          </h2>
          <p className="text-dark-brown/70 font-light text-base">
            Um ecossistema analítico para investigar a essência de cada negócio e traduzi-la em posicionamento autêntico, estratégico e livre de ruído genérico.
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
