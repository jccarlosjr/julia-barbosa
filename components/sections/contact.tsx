"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Calendar, Send, Check } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Por favor, informe seu nome." }),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  company: z.string().optional(),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    // Simulating Form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form Data Sent:", data);
    setIsSubmitted(true);
    setLoading(false);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Direct CTA & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <span className="text-sm font-semibold tracking-wider text-terracotta uppercase block">Contato</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-dark-brown leading-tight">
                Pronto para fazer sua marca crescer?
              </h2>
              <p className="text-dark-brown/75 font-light leading-relaxed">
                Agende uma conversa rápida de diagnóstico gratuito para analisarmos o posicionamento digital da sua marca e definir os próximos passos de growth.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <a 
                href="https://calendly.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 bg-terracotta text-white rounded-full font-medium transition-all hover:bg-terracotta/90 hover:scale-[1.02] shadow-lg shadow-terracotta/20 w-full sm:w-auto text-center"
              >
                <Calendar className="w-5 h-5" />
                Agendar Call no Calendly
              </a>

              <div className="flex items-center gap-3 text-sm text-dark-brown/70 pt-2">
                <Mail className="w-4 h-4 text-terracotta" />
                <span>contato@juliadias.com.br</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t border-rose-dust/30 pt-6">
              <span className="text-xs font-bold text-dark-brown uppercase tracking-wider block mb-4">Redes Sociais</span>
              <div className="flex gap-4">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-rose-dust/35 hover:bg-rose-dust/60 text-terracotta rounded-full transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-rose-dust/35 hover:bg-rose-dust/60 text-terracotta rounded-full transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-rose-dust/10 p-8 sm:p-10 rounded-3xl border border-rose-dust/40">
            <h3 className="text-xl font-serif text-dark-brown mb-6">Envie uma mensagem</h3>
            
            {isSubmitted ? (
              <div className="bg-white border border-rose-dust p-8 rounded-2xl text-center space-y-4">
                <div className="w-12 h-12 bg-rose-dust/30 text-terracotta rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-dark-brown">Mensagem enviada!</h4>
                <p className="text-sm text-dark-brown/70">
                  Obrigado pelo contato. Responderei no e-mail informado em até 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-dark-brown uppercase tracking-wider">Nome *</label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                  />
                  {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-dark-brown uppercase tracking-wider">E-mail Corporativo *</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="voce@empresa.com"
                    className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                  />
                  {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                </div>

                {/* Company (Optional) */}
                <div className="space-y-1.5">
                  <label htmlFor="company" className="text-xs font-bold text-dark-brown uppercase tracking-wider">Empresa / Site</label>
                  <input
                    id="company"
                    type="text"
                    {...register("company")}
                    placeholder="Nome da sua empresa"
                    className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-dark-brown uppercase tracking-wider">Mensagem *</label>
                  <textarea
                    id="message"
                    rows={4}
                    {...register("message")}
                    placeholder="Fale brevemente sobre o seu projeto ou necessidades..."
                    className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta resize-none"
                  />
                  {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-dark-brown hover:bg-dark-brown/95 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.01] disabled:opacity-70"
                >
                  {loading ? (
                    <span>Enviando...</span>
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
