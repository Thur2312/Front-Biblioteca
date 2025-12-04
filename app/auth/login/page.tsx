// app/(auth)/login/page.tsx (Corrigido)
"use client";
import { useState } from "react";
import { LogIn } from "lucide-react";
import { login } from "../../lib/api";
import { useAuth } from "../../components/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const { login: authLogin } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErro("");
    try {
      const res = await login(email, senha);
      authLogin(res.data.token, res.data.user);
    } catch (error: unknown) { // Mudado para unknown para melhor prática
      const message = error instanceof Error ? error.message : "Erro desconhecido";
      setErro(message || "Erro no login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/10 dark:bg-slate-800/10 border border-white/20 dark:border-slate-600 p-8 rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <LogIn /> Login
      </h1>
      {erro && <p className="text-red-500 mb-4">{erro}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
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
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}