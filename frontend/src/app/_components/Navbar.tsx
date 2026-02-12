import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link"; // Importe o Link para navegação otimizada

// Defina seus links em um array para facilitar a manutenção
const navLinks = [
  { name: "Contato", href: "/contato" },
  { name: "Sobre", href: "/sobre" },
  { name: "Empresas", href: "/empresas" },
];

export function NavB() {
  return (
    // 1. Tag <header> é semanticamente correta para a navegação principal
    <header className="bg-[#d7ffaa] text-black sticky top-0 z-50 shadow-md">
      {/* 2. Container centraliza e define a largura máxima */}
      <div className="container mx-auto px-0 sm:px-0 lg:px-0">
        {/* 3. A barra principal usa Flexbox para alinhamento horizontal */}
        <div className="flex justify-between items-center h-16">
          
          {/* Lado Esquerdo: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              {/* Substitua pela sua imagem do logo e ajuste width/height */}
              <Image 
                src="/akidoladologo.png" 
                alt="AKIDOLADO Logo" 
                width={62} 
                height={62} 
                className="rounded-full" 
              />
              <span className="text-xl font-bold tracking-tight">AKIDOLADO</span>
            </Link>
          </div>

          {/* Lado Direito: Links e Botões (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6">
            
            {/* Links de Navegação */}
            <div className="flex space-x-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-medium hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Botões de Ação */}
            <div className="flex space-x-3">
                <Button variant="outline" className="bg-white hover:bg-gray-100">
                    Login
                </Button>
                <Button>
                    Cadastrar
                </Button>
            </div>
          </nav>

          {/* Botão para Menu Mobile (você precisará de um estado para abri-lo) */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
                {/* Ícone de Menu (ex: do Lucide React) */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </Button>
          </div>

        </div>
      </div>
    </header>
  );
}