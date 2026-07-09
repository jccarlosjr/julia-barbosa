# Julia Barbosa | Branding, Tráfego Pago & Social Media

Este é o repositório do portfólio profissional de **Julia Barbosa**, especialista em posicionamento de marca (Branding), anúncios online (Tráfego Pago) e gestão de relevância digital (Social Media). 

O projeto foi desenvolvido com tecnologias modernas focando em performance, fluidez visual e ótimas práticas de SEO.

---

## 🚀 Tecnologias Utilizadas

O projeto utiliza as seguintes tecnologias no seu core:

* **Next.js 16 (App Router & Turbopack)**: Framework React para aplicações web rápidas com suporte a rotas estáticas.
* **Tailwind CSS v4**: Framework utilitário de CSS de última geração para design responsivo e de alto desempenho.
* **TypeScript**: Tipagem estática para maior robustez e previsibilidade do código.
* **Framer Motion & GSAP**: Bibliotecas de animações avançadas para micro-interações fluidas.
* **Lenis**: Rolagem suave (smooth scroll) integrada para uma experiência premium de navegação.
* **Lucide React**: Biblioteca de ícones modernos e vetorizados.

---

## 🛠️ Como Executar Localmente

Siga os passos abaixo para rodar o projeto em sua máquina local de desenvolvimento:

1. **Clonar o Repositório:**
   ```bash
   git clone https://github.com/jccarlosjr/julia-barbosa.git
   cd julia-barbosa
   ```

2. **Instalar as Dependências:**
   ```bash
   npm install
   ```

3. **Executar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acessar no Navegador:**
   Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado em tempo real.

---

## 📦 Como Publicar no GitHub Pages

O projeto está configurado para exportação estática (`output: 'export'`) e deploy direto com um único comando:

1. **Configurar a branch no GitHub:**
   Certifique-se de que o seu repositório remoto está adicionado no git (`git remote add origin https://github.com/jccarlosjr/julia-barbosa.git`).

2. **Executar o Comando de Deploy:**
   No seu terminal, execute:
   ```bash
   npm run deploy
   ```
   *Este comando gerará os arquivos estáticos compilados e otimizados do Next.js na pasta `/out` (via `npm run build`) e, em seguida, os enviará automaticamente para a branch `gh-pages` do seu repositório.*

3. **Ativar o GitHub Pages no Painel:**
   * Vá nas **Settings** (Configurações) do seu repositório no GitHub.
   * Acesse a aba **Pages** no menu lateral esquerdo.
   * Em **Build and deployment > Branch**, selecione a branch `gh-pages` e a pasta `/root`.
   * Salve e o site estará online no link oficial em poucos minutos!

---

## 📂 Estrutura do Projeto

* `app/`: Contém as páginas, rotas e estilos globais (App Router do Next.js).
* `components/`:
  * `sections/`: Componentes modulares correspondentes a cada seção da página inicial (Navbar, Hero, Metrics, About, Specialties, Cases, Testimonials, Process, Contact, Footer).
  * `providers/`: Provedores de contexto globais (como rolagem suave Lenis).
  * `ui/`: Componentes menores e reutilizáveis de interface (Magnetic containers, Custom cursor, Loader, etc.).
* `public/`: Assets estáticos da aplicação (logos, imagens otimizadas de cases e imagens de perfil).
