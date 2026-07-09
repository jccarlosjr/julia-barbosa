"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

export default function Metrics() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const metricsData = [
    {
      value: 40,
      suffix: "",
      prefix: "+",
      label: "Marcas Posicionadas",
      description: "Identidades visuais e tom de voz unificados",
    },
    {
      value: 150,
      suffix: "%",
      prefix: "+",
      label: "Crescimento de Engajamento",
      description: "Média de alcance nas campanhas de social media",
    },
    {
      value: 3,
      suffix: "M+",
      prefix: "R$ ",
      label: "Receita via Growth",
      description: "Faturamento gerado por funis otimizados",
    },
    {
      value: 80,
      suffix: "",
      prefix: "+",
      label: "Campanhas Ativadas",
      description: "Ações de social media de alta conversão",
    },
  ];

  return (
    <section ref={containerRef} className="py-20 bg-rose-dust/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metricsData.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 rounded-2xl border border-rose-dust/60 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-4xl sm:text-5xl font-serif text-dark-brown font-bold tracking-tight block mb-2">
                  {isInView ? (
                    <CountUp
                      start={0}
                      end={metric.value}
                      duration={2.5}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  ) : (
                    `${metric.prefix}0${metric.suffix}`
                  )}
                </span>
                <span className="text-md font-semibold text-terracotta block mb-2">
                  {metric.label}
                </span>
              </div>
              <p className="text-sm text-dark-brown/70 leading-relaxed font-light">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
