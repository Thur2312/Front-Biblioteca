export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  isbn?: string;
  disponivel: boolean;
}

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  role: 'admin' | 'user';
}

export interface Emprestimo {
  id: number;
  livroId: number;
  usuarioId: number;
  dataEmprestimo: string;
  dataDevolucao?: string;
}

export interface Reserva {
  id: number;
  livroId: number;
  usuarioId: number;
  dataReserva: string;
}