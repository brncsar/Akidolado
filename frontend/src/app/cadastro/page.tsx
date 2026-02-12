import { CadastroForm } from "../_components/CadastroForm";

export default function CadastrarPage() {
  return (
    <main className="p-6">
      <h1>Página de Cadastro</h1>
      <p>Aqui você pode cadastrar um novo usuário.</p>
      <CadastroForm/>
    </main>
  );
}
