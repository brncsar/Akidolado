"use client";

import { Mail, Instagram, Facebook, Github } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[#FFF8DC] border-t border-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {/* Logo / Identidade */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <h2 className="text-2xl font-bold text-gray-800">AKIDOLADO</h2>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs text-center md:text-left">
            Conectando você ao comércio local, valorizando a comunidade e promovendo sustentabilidade 🌿
          </p>
        </div>

        {/* Navegação */}
        <div className="flex flex-col items-center md:items-center space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Navegação</h3>
          <nav className="flex flex-col items-center md:items-start gap-2 text-sm text-gray-700">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Início
            </Link>
            <Link href="/cadastro" className="hover:text-blue-600 transition-colors">
              Cadastro
            </Link>
            <Link href="/sobre" className="hover:text-blue-600 transition-colors">
              Sobre
            </Link>
            <Link href="/contato" className="hover:text-blue-600 transition-colors">
              Contato
            </Link>
          </nav>
        </div>

        {/* Contato e redes sociais */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Contato</h3>
          <p className="text-sm text-gray-700 flex items-center gap-2">
            <Mail className="w-4 h-4" /> contato@akidolado.com
          </p>

          <div className="flex gap-4 mt-3">
            <Link
              href="https://www.instagram.com"
              target="_blank"
              className="text-gray-700 hover:text-pink-600 transition-transform hover:scale-110"
            >
              <Instagram className="w-5 h-5" /> 
            </Link>
            <Link
              href="https://www.facebook.com"
              target="_blank"
              className="text-gray-700 hover:text-blue-600 transition-transform hover:scale-110"
            >
              <Facebook className="w-5 h-5" /> 
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              className="text-gray-700 hover:text-gray-900 transition-transform hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Linha inferior de direitos autorais */}
      <div className="border-t border-gray-300 py-4 text-center text-xs text-gray-600 bg-[#FFF8DC]/60">
        © {new Date().getFullYear()} <span className="font-medium">Akidolado</span>. Todos os direitos reservados.
      </div>
    </footer>
  );
}
