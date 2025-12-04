"use client";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { register } from "../../lib/api";

export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErro("");
    try {
      await register(nome, email, senha);
      setSucesso("Registro realizado! Faça login.");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro no registro";
      setErro(message || "Erro no registro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/10 dark:bg-slate-800/10 border border-white/20 dark:border-slate-600 p-8 rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <UserPlus /> Registro
      </h1>
      {erro && <p className="text-red-500 mb-4">{erro}</p>}
      {sucesso && <p className="text-green-500 mb-4">{sucesso}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-3 rounded-lg bg-white/10 dark:bg-slate-700 border border-white/20 dark:border-slate-600"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          className="w-full p-3 rounded-lg bg-white/10 dark:bg-slate-700 border border-white/20 dark:border-slate-600"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full p-3 rounded-lg bg-white/10 dark:bg-slate-700 border border-white/20 dark:border-slate-600"
          placeholder="Senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <button className="w-full p-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition" disabled={loading}>
          {loading ? "Registrando..." : "Registrar"}
        </button>
      </form>
    </div>
  );
}