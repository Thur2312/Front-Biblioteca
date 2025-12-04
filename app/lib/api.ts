import axios from 'axios';
import { Livro, Usuario, Emprestimo, Reserva } from '../types';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Usuários
export const login = (email: string, senha: string) => api.post('/login', { email, senha });
export const register = (nome: string, email: string, senha: string) => api.post('/register', { nome, email, senha });
export const getUsuarios = () => api.get<Usuario[]>('/usuarios');

// Livros
export const getLivros = () => api.get<Livro[]>('/livros');
export const createLivro = (livro: Omit<Livro, 'id'>) => api.post('/livros', livro);
export const updateLivro = (id: number, livro: Partial<Livro>) => api.put(`/livros/${id}`, livro);
export const deleteLivro = (id: number) => api.delete(`/livros/${id}`);

// Empréstimos
export const getEmprestimos = () => api.get<Emprestimo[]>('/emprestimos');
export const createEmprestimo = (emprestimo: Omit<Emprestimo, 'id'>) => api.post('/emprestimos', emprestimo);
export const devolverEmprestimo = (id: number) => api.put(`/emprestimos/${id}/devolver`);

// Reservas
export const getReservas = () => api.get<Reserva[]>('/reservas');
export const createReserva = (reserva: Omit<Reserva, 'id'>) => api.post('/reservas', reserva);
export const deleteReserva = (id: number) => api.delete(`/reservas/${id}`);