import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-brown text-rose-dust/80 border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Brand name */}
        <div className="flex items-center gap-3">
          <Image 
            src="/logo.png" 
            alt="Logo Julia Barbosa" 
            width={32} 
            height={34} 
            className="object-contain"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="font-serif text-lg font-bold text-white">Julia Barbosa</span>
        </div>

        {/* Middle Side: Core message */}
        <p className="text-xs text-rose-dust/60 font-light text-center">
          Desenho a estratégia, a identidade e a execução que geram crescimento real.
        </p>

        {/* Right Side: Copyright */}
        <p className="text-xs text-rose-dust/40">
          &copy; {currentYear} Julia Barbosa. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
