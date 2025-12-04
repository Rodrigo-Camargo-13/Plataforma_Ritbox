import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Aula {
  id: number;
  titulo: string;
  descricao: string;
  youtube_url: string;
  youtube_id: string;
  thumbnail: string;
  duracao: string;
  nivel: 'Iniciante' | 'Intermediario' | 'Avancado';
  calorias: string;
  categoria: string;
  dicas: string[];
  ativa: boolean;
  criado_em: Date;
  atualizado_em: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AulasService {
  private readonly API_URL = '/api';

  constructor(private readonly http: HttpClient) {}

  // ===== CRUD =====

  getTodasAulas(): Observable<Aula[]> {
    return this.http.get<Aula[]>(`${this.API_URL}/aulas`).pipe(
      map(aulas => aulas.map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      })))
    );
  }

  getAulasAtivas(): Observable<Aula[]> {
    return this.http.get<Aula[]>(`${this.API_URL}/aulas/ativas`).pipe(
      map(aulas => aulas.map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      })))
    );
  }

  getAulaPorId(id: number): Observable<Aula> {
    return this.http.get<Aula>(`${this.API_URL}/aulas/${id}`).pipe(
      map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      }))
    );
  }

  adicionarAula(aula: Omit<Aula, 'id' | 'criado_em' | 'atualizado_em'>): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(`${this.API_URL}/aulas`, aula);
  }

  atualizarAula(id: number, aula: Partial<Aula>): Observable<{ success: boolean }> {
    return this.http.put<{ success: boolean }>(`${this.API_URL}/aulas/${id}`, aula);
  }

  toggleAulaAtiva(id: number): Observable<{ success: boolean }> {
    return this.http.patch<{ success: boolean }>(`${this.API_URL}/aulas/${id}/toggle`, {});
  }

  removerAula(id: number): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(`${this.API_URL}/aulas/${id}`);
  }

  // ===== HELPERS =====

  extrairYoutubeId(url: string): string {
    if (!url) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = regExp.exec(url);
    return match?.[2]?.length === 11 ? match[2] : '';
  }

  gerarThumbnail(youtubeId: string): string {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
}