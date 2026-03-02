"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock } from "lucide-react"; // Ícones elegantes
import { login } from "@/services/api";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const data = await login(email, senha);

    localStorage.setItem("token", data.access_token);

    window.location.href = "/";

  } catch (error) {
    alert("Email ou senha incorretos!!!!");
  }
};

  return (
    <section className="flex items-center justify-center min-h-screen  bg-[#FFF8DC]">
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md border ">
        <h1 className="text-3xl font-extrabold text-center text-green-700 mb-2">
          Bem-vindo de volta 🔰
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Entre e conecte-se ao melhor do comércio local
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Campo de E-mail */}
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-400 transition">
            <Mail className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="email"
              placeholder="Seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-800"
              required
            />
          </div>

          {/* Campo de Senha */}
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-400 transition">
            <Lock className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="password"
              placeholder="Sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-800"
              required
            />
          </div>

          {/* Botão de Login */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md font-semibold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5"
          >
            Entrar
          </button>

          {/* Links adicionais */}
          <div className="flex flex-col items-center mt-4 text-sm text-gray-600 space-y-1">
            <Link href="/recuperar-senha" className="hover:underline">
              Esqueci minha senha
            </Link>
            <p>
              Não tem uma conta?{" "}
              <Link href="/cadastro" className="text-green-700 font-semibold hover:underline">
                Cadastrar-se
              </Link>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
