"use client";
import Link from "next/link";
import { BookOpen, Calendar, Users, ClipboardList, Library } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-900 dark:text-white drop-shadow-lg flex items-center justify-center gap-3 mb-4">
          <Library className="w-12 h-12 text-blue-600 dark:text-blue-400" />
          Bem-vindo à Biblioteca
        </h1>
        <p className="text-lg text-blue-700 dark:text-blue-300 opacity-80">
          Explore nossas seções e gerencie tudo com facilidade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <Link href="/livros" className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
          <div className="flex flex-col items-center text-center">
            <BookOpen className="w-16 h-16 text-blue-600 dark:text-blue-400 mb-4 group-hover:animate-bounce" />
            <h3 className="text-2xl font-semibold text-blue-900 dark:text-white mb-2">Livros</h3>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Navegue e gerencie nossa coleção.</p>
          </div>
        </Link>
        <Link href="/emprestimos" className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
          <div className="flex flex-col items-center text-center">
            <ClipboardList className="w-16 h-16 text-blue-600 dark:text-blue-400 mb-4 group-hover:animate-bounce" />
            <h3 className="text-2xl font-semibold text-blue-900 dark:text-white mb-2">Empréstimos</h3>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Controle empréstimos e devoluções.</p>
          </div>
        </Link>
        <Link href="/clientes" className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
          <div className="flex flex-col items-center text-center">
            <Users className="w-16 h-16 text-blue-600 dark:text-blue-400 mb-4 group-hover:animate-bounce" />
            <h3 className="text-2xl font-semibold text-blue-900 dark:text-white mb-2">Clientes</h3>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Gerencie usuários e perfis.</p>
          </div>
        </Link>
        <Link href="/reservas" className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-blue-200 dark:border-slate-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
          <div className="flex flex-col items-center text-center">
            <Calendar className="w-16 h-16 text-blue-600 dark:text-blue-400 mb-4 group-hover:animate-bounce" />
            <h3 className="text-2xl font-semibold text-blue-900 dark:text-white mb-2">Reservas</h3>
            <p className="text-blue-700 dark:text-blue-300 opacity-80">Veja e organize reservas.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
