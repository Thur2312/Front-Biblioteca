// app/page.tsx (Página Inicial - Dashboard Protegido)
"use client";
import ProtectedRoute from "./components/ProtectedRoute";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Users, ClipboardList, BarChart3, Bell, Calendar, Settings } from "lucide-react";
import { getLivros, getUsuarios, getEmprestimos } from "./lib/api";

export default function HomePage() {
  const [stats] = useState({
    totalLivros: 1250,
    usuariosAtivos: 450,
    emprestimosHoje: 23,
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-5xl font-extrabold text-blue-900 dark:text-white drop-shadow-lg flex items-center gap-3">
            <BookOpen className="w-12 h-12" />
            Biblioteca Dashboard
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-4">Bem-vindo à Biblioteca!</h2>
            <p className="text-lg text-blue-800 dark:text-blue-300 opacity-80">
              Aqui você pode gerenciar livros, usuários e visualizar informações do sistema. Explore as seções abaixo para acessar funcionalidades.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Total de Livros</h3>
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.totalLivros}</p>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Usuários Ativos</h3>
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.usuariosAtivos}</p>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl text-center">
            <ClipboardList className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Empréstimos Hoje</h3>
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.emprestimosHoje}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-4 mb-4">
              <Bell className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-blue-900 dark:text-white">Notificações</h3>
            </div>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Nenhuma nova notificação. Tudo em dia!</p>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-4 mb-4">
              <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-blue-900 dark:text-white">Eventos</h3>
            </div>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Próximo: Feira do Livro - 15/10</p>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group cursor-pointer">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-lg font-semibold text-blue-900 dark:text-white">Relatórios</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Visualize estatísticas detalhadas.</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group cursor-pointer">
            <div className="flex items-center gap-4">
              <Settings className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-lg font-semibold text-blue-900 dark:text-white">Configurações</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Ajuste preferências do sistema.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/livros"
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group"
          >
            <div className="flex items-center gap-4">
              <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Gerenciar Livros</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Adicione, edite ou remova livros da coleção.</p>
              </div>
            </div>
          </Link>

          <Link
            href="/emprestimos"
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group"
          >
            <div className="flex items-center gap-4">
              <ClipboardList className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Gerenciar Empréstimos</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Controle empréstimos e devoluções.</p>
              </div>
            </div>
          </Link>

          <Link
            href="/clientes"
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group"
          >
            <div className="flex items-center gap-4">
              <Users className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Gerenciar Clientes</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Administre usuários e permissões.</p>
              </div>
            </div>
          </Link>

          <Link
            href="/reservas"
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition hover:bg-blue-50 dark:hover:bg-slate-700 group"
          >
            <div className="flex items-center gap-4">
              <Calendar className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
              <div>
                <h3 className="text-xl font-semibold text-blue-900 dark:text-white">Gerenciar Reservas</h3>
                <p className="text-blue-700 dark:text-blue-300 opacity-80">Veja e organize reservas de livros.</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}