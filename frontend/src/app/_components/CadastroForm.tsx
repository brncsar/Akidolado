"use client";
import { useState } from "react";

export function CadastroForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ nome, email, senha });
    // Aqui você futuramente fará a chamada para sua API Nest.js
  };

  return (
    <form
      onSubmit={handleSubmit}
      // ADICIONADA A CLASSE 'mx-auto' aqui:
      className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md mx-auto" 
    >
      <div className="mb-4">
        <label className="block mb-1 font-medium">Nome</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full p-2 border rounded-md"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">E-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded-md"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full p-2 border rounded-md"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
      >
        Cadastrar
      </button>
    </form>
  );
}