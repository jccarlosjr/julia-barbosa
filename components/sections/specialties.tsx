"use client";

import { motion } from "framer-motion";
import { Palette, Target, Share2, Video, ChevronRight } from "lucide-react";

export default function Specialties() {
  const specialties = [
    {
      icon: Palette,
      title: "Branding & Identidade",
      description: "Construo bases sólidas para a sua marca ser lembrada e desejada.",
      features: [
        "Posicionamento de marca único",
        "Design de identidade visual & Monogramas",
        "Tom de voz e manual de comunicação",
        "Diferenciação competitiva de mercado"
      ],
      color: "bg-rose-dust/35",
      accent: "text-terracotta"
    },
    {
      icon: Target,
      title: "Tráfego Pago",
      description: "Atraio a atenção do seu cliente ideal e direciono para o seu canal de vendas.",
      features: [
        "Gestão e anúncios (Meta Ads, Google Ads, TikTok Ads)",
        "Segmentação avançada e público-alvo qualificado",
        "Otimização diária de verba e testes de criativos",
        "Estruturação de trackeamento e relatórios de ROI"
      ],
      color: "bg-terracotta/10",
      accent: "text-terracotta"
    },
    {
      icon: Share2,
      title: "Social Media Strategy",
      description: "Crio conteúdo nativo que gera conversas e constrói comunidades.",
      features: [
        "Estratégia de conteúdo e calendários editoriais",
        "Desenvolvimento de audiência ativa e comunidade",
        "Parceria estratégica com micro-influenciadores",
        "Análise de dados de engajamento e métricas de alcance"
      ],
      color: "bg-rose-dust/35",
      accent: "text-terracotta"
    },
    {
      icon: Video,
      title: "Captação & Edição",
      description: "Produzo material audiovisual profissional adaptado aos formatos digitais.",
      features: [
        "Gravação de fotos e vídeos em alta resolução",
        "Edição dinâmica focada em retenção (Reels e TikTok)",
        "Roteirização conceitual e direção de arte",
        "Color grading, tratamento e sonorização premium"
      ],
      color: "bg-terracotta/10",
      accent: "text-terracotta"
    }
  ];

  return (
    <section id="specialties" className="py-24 bg-rose-dust/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-semibold tracking-wider text-terracotta uppercase">Especialidades</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown">
            Uma abordagem integrada para o seu negócio crescer
          </h2>
          <p className="text-dark-brown/70 font-light text-base">
            Eu não faço apenas posts ou anúncios isolados. Eu conecto a essência da sua marca com estratégias de vendas que funcionam no mundo real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-white p-8 rounded-3xl border border-rose-dust/40 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl ${spec.color} flex items-center justify-center mb-6`}>
                    <Icon className={`w-6 h-6 ${spec.accent}`} />
                  </div>
                  <h3 className="text-xl font-bold text-dark-brown mb-3 group-hover:text-terracotta transition-colors duration-200">
                    {spec.title}
                  </h3>
                  <p className="text-dark-brown/75 text-sm font-light leading-relaxed mb-6">
                    {spec.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {spec.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs text-dark-brown/85">
                        <ChevronRight className="w-3.5 h-3.5 text-terracotta shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-8 pt-6 border-t border-rose-dust/20">
                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta hover:gap-3 transition-all duration-300"
                  >
                    Quero essa estratégia para minha marca
                    <ChevronRight className="w-4.5 h-4.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
