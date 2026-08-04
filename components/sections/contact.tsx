"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Calendar, Send, Check } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Por favor, informe seu nome." }),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  phone: z
    .string()
    .min(1, { message: "Por favor, informe seu telefone/WhatsApp." })
    .refine((val) => val.replace(/\D/g, "").length >= 10, {
      message: "Por favor, informe um telefone válido com DDD (mínimo 10 dígitos).",
    }),
  company: z.string().optional(),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Mask helper functions
const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const formatEmail = (value: string) => {
  return value.toLowerCase().replace(/\s+/g, "");
};

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const emailReg = register("email");
  const phoneReg = register("phone");

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch("https://formsubmit.co/ajax/diasjuliabarbosa@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company || "Não informada",
          message: data.message,
          _subject: `Novo contato via Portfólio: ${data.name}`,
          _captcha: "false",
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
      } else {
        setErrorMessage("Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.");
      }
    } catch (err) {
      console.error("Erro ao enviar formulário via FormSubmit:", err);
      setErrorMessage("Erro de conexão. Por favor, tente novamente mais tarde.");
    } finally {
      setLoading(false);
    }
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
                Se você tem um projeto em mente ou gostaria de entender como posso ajudar a impulsionar a sua marca, entre em contato pelo formulário abaixo ou pelas redes sociais.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-dark-brown/70 pt-2">
                <Mail className="w-4 h-4 text-terracotta" />
                <span>diasjuliabarbosa@gmail.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t border-rose-dust/30 pt-6">
              <span className="text-xs font-bold text-dark-brown uppercase tracking-wider block mb-4">Redes Sociais</span>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/julia-barbosa-858669145/"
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
                  href="https://www.instagram.com/mkt.jub/"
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
                <a
                  href="https://wa.me/557998950468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-rose-dust/35 hover:bg-rose-dust/60 text-terracotta rounded-full transition-colors flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.926 0-3.813-.518-5.46-1.503l-.391-.233-4.053 1.062 1.082-3.953-.257-.409A9.85 9.85 0 0 1 1.2 11.916c0-5.447 4.431-9.878 9.878-9.878 2.64 0 5.12 1.03 6.985 2.897 1.867 1.867 2.895 4.348 2.895 6.983 0 5.449-4.432 9.878-9.878 9.878m0-18.064c-4.514 0-8.186 3.673-8.186 8.186 0 1.439.375 2.842 1.087 4.075l.17.296-.719 2.628 2.688-.705.286.17a8.14 8.14 0 0 0 4.195 1.157c4.514 0 8.186-3.673 8.186-8.186 0-2.186-.85-4.241-2.397-5.787-1.547-1.547-3.602-2.397-5.787-2.397" />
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

                {/* Grid for Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-dark-brown uppercase tracking-wider">E-mail Corporativo *</label>
                    <input
                      id="email"
                      type="email"
                      {...emailReg}
                      onChange={(e) => {
                        e.target.value = formatEmail(e.target.value);
                        emailReg.onChange(e);
                      }}
                      autoCapitalize="none"
                      autoComplete="email"
                      spellCheck={false}
                      placeholder="voce@empresa.com"
                      className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                    />
                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-dark-brown uppercase tracking-wider">Telefone / WhatsApp *</label>
                    <input
                      id="phone"
                      type="tel"
                      {...phoneReg}
                      onChange={(e) => {
                        e.target.value = formatPhone(e.target.value);
                        phoneReg.onChange(e);
                      }}
                      maxLength={15}
                      placeholder="(99) 99999-9999"
                      className="w-full px-4 py-3 rounded-xl border border-rose-dust/50 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                    />
                    {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                  </div>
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

                {errorMessage && (
                  <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-200 rounded-xl">
                    {errorMessage}
                  </div>
                )}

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
