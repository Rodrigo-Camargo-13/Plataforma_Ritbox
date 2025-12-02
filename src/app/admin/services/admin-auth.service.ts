import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private readonly ADMIN_TOKEN_KEY = 'gabifit_admin_token';
  private readonly ADMIN_EMAIL_KEY = 'gabifit_admin_email';
  
  // CREDENCIAIS DO ADMIN - Sua cliente vai usar isso
  // Em produção, isso deveria estar em um backend seguro
  private readonly ADMIN_CREDENTIALS = {
    email: 'gabi@gabifit.com',
    senha: 'GabiFit@2025', // Senha que sua cliente vai usar
    nome: 'Gabi Kanitz'
  };

  private loggedIn = new BehaviorSubject<boolean>(this.isAuthenticated());

  constructor(private readonly router: Router) {}

  get isLoggedIn$(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.ADMIN_TOKEN_KEY);
  }

  getAdminEmail(): string {
    return localStorage.getItem(this.ADMIN_EMAIL_KEY) || '';
  }

  getAdminNome(): string {
    return this.ADMIN_CREDENTIALS.nome;
  }

  login(email: string, senha: string): { success: boolean; message: string } {
    // Valida credenciais
    if (email === this.ADMIN_CREDENTIALS.email && senha === this.ADMIN_CREDENTIALS.senha) {
      const token = this.gerarToken();
      localStorage.setItem(this.ADMIN_TOKEN_KEY, token);
      localStorage.setItem(this.ADMIN_EMAIL_KEY, email);
      this.loggedIn.next(true);
      
      return { success: true, message: 'Login realizado com sucesso!' };
    }

    return { success: false, message: 'Email ou senha incorretos.' };
  }

  logout(): void {
    localStorage.removeItem(this.ADMIN_TOKEN_KEY);
    localStorage.removeItem(this.ADMIN_EMAIL_KEY);
    this.loggedIn.next(false);
    this.router.navigate(['/admin/login']);
  }

  // Altera senha do admin (salva no localStorage para persistência simples)
  alterarSenha(senhaAtual: string, novaSenha: string): { success: boolean; message: string } {
    const senhasSalvas = localStorage.getItem('gabifit_admin_senha_custom');
    const senhaAtualCorreta = senhasSalvas || this.ADMIN_CREDENTIALS.senha;

    if (senhaAtual !== senhaAtualCorreta) {
      return { success: false, message: 'Senha atual incorreta.' };
    }

    if (novaSenha.length < 6) {
      return { success: false, message: 'A nova senha deve ter pelo menos 6 caracteres.' };
    }

    localStorage.setItem('gabifit_admin_senha_custom', novaSenha);
    return { success: true, message: 'Senha alterada com sucesso!' };
  }

  private gerarToken(): string {
    return 'admin_' + Date.now() + '_' + Math.random().toString(36).substr(2, 16);
  }
}