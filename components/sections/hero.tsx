"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Magnetic from "@/components/ui/magnetic";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-dark-brown to-[#472c20] text-white overflow-hidden py-24 px-6">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,217,213,0.08),transparent_45%)]" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left space-y-8 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-rose-dust text-sm font-medium tracking-wide uppercase"
          >
            <Sparkles className="w-4 h-4 text-terracotta animate-pulse" />
            Branding · Tráfego Pago · Social Media
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.1] tracking-tight text-white"
          >
            Marcas que crescem não acontecem por <span className="text-rose-dust italic">acaso</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-rose-dust/80 max-w-xl font-light leading-relaxed"
          >
            Eu desenho a estratégia, a identidade e a execução que transformam negócios comuns em referências do mercado.
          </motion.p>

          {/* Social Proof Hook */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-rose-dust/60 border-l-0 lg:border-l border-terracotta/50 pl-0 lg:pl-4 py-1"
          >
            <span className="font-semibold text-white">+40 marcas construídas</span>
            <span className="text-terracotta">•</span>
            <span className="font-semibold text-white">+R$3M em receita via tráfego</span>
          </motion.div>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto pt-4"
          >
            <Magnetic>
              <a 
                href="#contact" 
                className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-terracotta text-white rounded-full font-medium transition-all duration-300 hover:bg-terracotta/90 hover:scale-[1.02] active:scale-95 shadow-lg shadow-terracotta/25 cursor-pointer"
              >
                Agendar Diagnóstico
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a 
                href="#cases" 
                className="flex items-center justify-center px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-medium transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                Ver Cases
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Content - Premium Monogram Graphic */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center"
          >
            {/* Spinning decorative borders */}
            <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-4 border border-dashed border-terracotta/30 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            <div className="absolute inset-10 border border-white/5 rounded-full" />
            
            {/* Main Central Emblem */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 bg-gradient-to-tr from-dark-brown to-terracotta rounded-full flex items-center justify-center shadow-2xl border border-white/10 overflow-hidden group">
              <div className="absolute inset-0" />
              <Image 
                src="/julia-barbosa/logo-light.png"
                alt="Logo Julia Barbosa"
                width={150}
                height={158}
                className="w-[150px] h-[158px] object-contain transition-transform duration-700 group-hover:scale-110"
                priority
              />
              
              {/* Micro decoration */}

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
