import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Aluna {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  provider?: 'email' | 'google' | 'facebook';
  ativa: boolean;
  criado_em: Date;
  ultimo_acesso?: Date;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  aluna?: Aluna;
}

@Injectable({
  providedIn: 'root'
})
export class AlunasService {
  private readonly API_URL = '/api';
  private readonly alunaLogada = new BehaviorSubject<Aluna | null>(null);

  constructor(private readonly http: HttpClient) {
    this.verificarSessao();
  }

  private verificarSessao(): void {
    const token = localStorage.getItem('ritbox_user_token');
    const alunaData = localStorage.getItem('ritbox_user_data');
    if (token && alunaData) {
      this.alunaLogada.next(JSON.parse(alunaData));
    }
  }

  // ===== AUTENTICAÇÃO =====

  cadastrar(dados: { nome: string; email: string; senha: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/alunas/cadastro`, dados).pipe(
      tap(response => {
        if (response.success && response.token && response.aluna) {
          this.salvarSessao(response.token, response.aluna);
        }
      })
    );
  }

  login(email: string, senha: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/alunas/login`, { email, senha }).pipe(
      tap(response => {
        if (response.success && response.token && response.aluna) {
          this.salvarSessao(response.token, response.aluna);
        }
      })
    );
  }

  loginSocial(email: string, nome: string, provider: 'google' | 'facebook'): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/alunas/cadastro`, { 
      nome, 
      email, 
      senha: Math.random().toString(36),
      provider 
    }).pipe(
      tap(response => {
        if (response.success && response.token && response.aluna) {
          this.salvarSessao(response.token, response.aluna);
        }
      })
    );
  }

  private salvarSessao(token: string, aluna: Aluna): void {
    localStorage.setItem('ritbox_user_token', token);
    localStorage.setItem('ritbox_user_data', JSON.stringify(aluna));
    localStorage.setItem('ritbox_user_email', aluna.email);
    localStorage.setItem('ritbox_user_name', aluna.nome);
    localStorage.setItem('ritbox_user_id', aluna.id.toString());
    this.alunaLogada.next(aluna);
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_data');
    localStorage.removeItem('ritbox_user_email');
    localStorage.removeItem('ritbox_user_name');
    localStorage.removeItem('ritbox_user_id');
    localStorage.removeItem('ritbox_user_provider');
    this.alunaLogada.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('ritbox_user_token');
  }

  getUsuarioLogado(): Aluna | null {
    return this.alunaLogada.value;
  }

  getUsuarioLogadoObservable(): Observable<Aluna | null> {
    return this.alunaLogada.asObservable();
  }

  // ===== CRUD (ADMIN) =====

  getTodasAlunas(): Observable<Aluna[]> {
    return this.http.get<Aluna[]>(`${this.API_URL}/alunas`);
  }

  toggleAlunaAtiva(id: number): Observable<{ success: boolean }> {
    return this.http.patch<{ success: boolean }>(`${this.API_URL}/alunas/${id}/toggle`, {});
  }

  removerAluna(id: number): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(`${this.API_URL}/alunas/${id}`);
  }

  // ===== ESTATÍSTICAS =====

  getEstatisticas(): Observable<{ total: number; ativas: number }> {
    return this.http.get<{ total: number; ativas: number }>(`${this.API_URL}/admin/stats`).pipe(
      tap((stats: any) => stats.alunas)
    );
  }
}