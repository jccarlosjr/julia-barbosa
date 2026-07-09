"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/ui/magnetic";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sobre", href: "#about" },
    { name: "Especialidades", href: "#specialties" },
    { name: "Cases", href: "#cases" },
    { name: "Processo", href: "#process" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-dark-brown/90 backdrop-blur-md border-b border-white/5 py-4" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-semibold text-white tracking-tight flex items-center gap-2 group">
            <Image 
              src="/logo.png" 
              alt="Logo Julia Barbosa" 
              width={40} 
              height={42} 
              className="object-contain transition-transform duration-300 group-hover:rotate-12"
              style={{ width: "auto", height: "auto" }}
              priority
            />
            <span className="sm:inline-block font-sans text-sm font-semibold tracking-widest text-rose-dust uppercase">
              Julia Barbosa
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-rose-dust/80 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Magnetic>
              <Link 
                href="#contact" 
                className="px-5 py-2.5 bg-terracotta hover:bg-terracotta/90 text-white rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer block"
              >
                Falar Comigo
              </Link>
            </Magnetic>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-rose-dust hover:text-white transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-dark-brown/98 backdrop-blur-lg flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 group">
                <Image 
                  src="/logo.png" 
                  alt="Logo Julia Barbosa" 
                  width={32} 
                  height={34} 
                  className="object-contain"
                  style={{ width: "auto", height: "auto" }}
                  priority
                />
                <span className="font-sans text-sm font-semibold tracking-widest text-rose-dust uppercase">
                  Julia Barbosa
                </span>
              </Link>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-rose-dust hover:text-white"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col items-center justify-center space-y-8 my-auto">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-serif text-rose-dust hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="w-full max-w-xs text-center px-6 py-4 bg-terracotta text-white rounded-full font-medium text-lg mt-4"
              >
                Agendar Diagnóstico
              </Link>
            </nav>

            <div className="text-center text-xs text-rose-dust/40">
              © {new Date().getFullYear()} Julia Barbosa. Todos os direitos reservados.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
