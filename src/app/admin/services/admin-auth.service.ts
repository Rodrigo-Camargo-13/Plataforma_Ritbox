import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Admin {
  id: number;
  nome: string;
  email: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  admin?: Admin;
}

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private readonly API_URL = '/api';
  private readonly TOKEN_KEY = 'gabifit_admin_token';
  private readonly ADMIN_KEY = 'gabifit_admin_data';
  
  private readonly adminLogado = new BehaviorSubject<Admin | null>(null);

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {
    this.verificarSessao();
  }

  private verificarSessao(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const adminData = localStorage.getItem(this.ADMIN_KEY);
    if (token && adminData) {
      this.adminLogado.next(JSON.parse(adminData));
    }
  }

  login(email: string, senha: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/admin/login`, { email, senha }).pipe(
      tap(response => {
        if (response.success && response.token && response.admin) {
          localStorage.setItem(this.TOKEN_KEY, response.token);
          localStorage.setItem(this.ADMIN_KEY, JSON.stringify(response.admin));
          this.adminLogado.next(response.admin);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ADMIN_KEY);
    this.adminLogado.next(null);
    this.router.navigate(['/admin/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getAdmin(): Admin | null {
    return this.adminLogado.value;
  }

  getAdminNome(): string {
    const admin = this.getAdmin();
    return admin?.nome || 'Admin';
  }

  getAdminEmail(): string {
    const admin = this.getAdmin();
    return admin?.email || '';
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
}