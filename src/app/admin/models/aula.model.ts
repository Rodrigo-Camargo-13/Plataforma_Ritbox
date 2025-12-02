export interface Aula {
  id: string;
  titulo: string;
  descricao: string;
  youtubeUrl: string;
  youtubeId: string;
  thumbnail: string;
  duracao: string;
  nivel: 'Iniciante' | 'Intermediario' | 'Avancado';
  calorias: string;
  categoria: string;
  dicas: string[];
  ativa: boolean;
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface AdminUser {
  email: string;
  nome: string;
  senha?: string;
}