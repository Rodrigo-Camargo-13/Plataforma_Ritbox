import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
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
  video_r2_key?: string;
  video_url?: string;
  // Novos campos
  programa?: string;
  semana?: number;
  dia_semana?: string;
  tipo_treino?: string;
  is_aula_vivo?: number;
  youtube_live_url?: string;
  data_aula?: string;
  pdf_url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AulasService {
  private readonly API_URL = '/api';

  constructor(private readonly http: HttpClient) {}

  getTodasAulas(): Observable<Aula[]> {
    return this.http.get<Aula[]>(this.API_URL + '/aulas').pipe(
      map(aulas => aulas.map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      })))
    );
  }

  getAulasAtivas(): Observable<Aula[]> {
    return this.http.get<Aula[]>(this.API_URL + '/aulas/ativas').pipe(
      map(aulas => aulas.map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      })))
    );
  }

  getAulaPorId(id: number): Observable<Aula> {
    return this.http.get<Aula>(this.API_URL + '/aulas/' + id).pipe(
      map(a => ({
        ...a,
        dicas: typeof a.dicas === 'string' ? JSON.parse(a.dicas) : a.dicas || []
      }))
    );
  }

  assistirAula(id: number): Observable<{ success: boolean; aula: Aula }> {
    const token = localStorage.getItem('ritbox_user_token');
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.get<{ success: boolean; aula: Aula }>(this.API_URL + '/aulas/' + id + '/assistir', { headers }).pipe(
      map(response => ({
        ...response,
        aula: {
          ...response.aula,
          dicas: typeof response.aula.dicas === 'string' ? JSON.parse(response.aula.dicas) : response.aula.dicas || []
        }
      }))
    );
  }

  adicionarAula(aula: any): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(this.API_URL + '/aulas', aula);
  }

  atualizarAula(id: number, aula: Partial<Aula>): Observable<{ success: boolean }> {
    return this.http.put<{ success: boolean }>(this.API_URL + '/aulas/' + id, aula);
  }

  toggleAulaAtiva(id: number): Observable<{ success: boolean }> {
    return this.http.patch<{ success: boolean }>(this.API_URL + '/aulas/' + id + '/toggle', {});
  }

  removerAula(id: number): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(this.API_URL + '/aulas/' + id);
  }

  extrairYoutubeId(url: string): string {
    if (!url) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|live\/|&v=)([^#&?]*).*/;
    const match = regExp.exec(url);
    return match?.[2]?.length === 11 ? match[2] : '';
  }

  gerarThumbnail(youtubeId: string): string {
    return 'https://img.youtube.com/vi/' + youtubeId + '/maxresdefault.jpg';
  }
}
