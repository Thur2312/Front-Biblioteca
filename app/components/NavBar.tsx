"use client";
import Link from "next/link";
import { Book, LogIn, UserPlus, Library, Sun, Moon, ArrowLeft, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "./ThemeContext";
import { useAuth } from "./AuthContext";

export default function NavBar() {
  const { dark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl backdrop-blur-xl border shadow-2xl rounded-3xl px-8 py-4 flex items-center justify-between z-50 transition-all duration-300 hover:shadow-3xl hover:scale-105 ${
      dark ? "bg-slate-800/20 border-slate-600/30" : "bg-linear-to-r from-white/20 via-blue-100/20 to-white/20 border-white/30"
    }`}>
      <button onClick={() => router.back()} className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
        dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
      }`}>
        <ArrowLeft className="w-5 h-5" /> Voltar
      </button>

      <div className="flex items-center gap-3 text-xl font-bold drop-shadow-lg">
        <Library className={`w-8 h-8 animate-pulse ${dark ? "text-blue-400" : "text-blue-600"}`} />
        <span className={`bg-linear-to-r bg-clip-text text-transparent ${
          dark ? "from-blue-400 to-purple-400" : "from-blue-600 to-purple-600"
        }`}>
          Biblioteca
        </span>
      </div>

      <div className="flex items-center gap-8 text-sm font-medium">
        <Link href="/livros" className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
          dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
        }`}>
          <Book className="w-5 h-5" /> Lista de Livros
        </Link>
        {!user ? (
          <>
            <Link href="/login" className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
              dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
            }`}>
              <LogIn className="w-5 h-5" /> Login
            </Link>
            <Link href="/register" className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
              dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
            }`}>
              <UserPlus className="w-5 h-5" /> Registro
            </Link>
          </>
        ) : (
          <button onClick={logout} className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
            dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
          }`}>
            <LogOut className="w-5 h-5" /> Logout
          </button>
        )}
        <button onClick={toggleTheme} className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
          dark ? "hover:bg-slate-700/50 hover:text-blue-300" : "hover:bg-blue-100/50 hover:text-blue-700"
        }`}>
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />} Tema
        </button>
      </div>
    </nav>
  );
}