import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-login-container">
      <div class="login-card">
        <div class="login-header">
          <div class="admin-badge">ADMIN</div>
          <h1>Painel <span class="gradient">Administrativo</span></h1>
          <p>Acesso exclusivo para gerenciamento</p>
        </div>

        <form (ngSubmit)="login()" class="login-form">
          <div class="form-group">
            <label>E-mail</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email"
              placeholder="seu@email.com"
              required>
          </div>

          <div class="form-group">
            <label>Senha</label>
            <div class="password-field">
              <input 
                [type]="mostrarSenha ? 'text' : 'password'" 
                [(ngModel)]="senha" 
                name="senha"
                placeholder="••••••••"
                required>
              <button type="button" class="toggle-password" (click)="mostrarSenha = !mostrarSenha">
                <svg *ngIf="!mostrarSenha" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg *ngIf="mostrarSenha" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>
          </div>

          <div *ngIf="erro" class="error-message">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {{ erro }}
          </div>

          <button type="submit" class="btn-login" [disabled]="loading">
            <span *ngIf="!loading">Entrar no Painel</span>
            <span *ngIf="loading">Entrando...</span>
          </button>
        </form>

        <div class="login-footer">
          <a routerLink="/">← Voltar ao site</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0A0A0A 0%, #1A0E2E 50%, #0A0A0A 100%);
      padding: 2rem;
    }

    .login-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 2.5rem;
      width: 100%;
      max-width: 420px;
    }

    .login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .admin-badge {
      display: inline-block;
      background: linear-gradient(135deg, #FF3CAC, #784BA0);
      color: #fff;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 2px;
      margin-bottom: 1rem;
    }

    .login-header h1 {
      font-size: 1.8rem;
      font-weight: 900;
      color: #fff;
      margin-bottom: 0.5rem;
    }

    .gradient {
      background: linear-gradient(135deg, #FF3CAC, #34E0B4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .login-header p {
      color: #A0A0A0;
      font-size: 0.9rem;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .form-group label {
      color: #fff;
      font-weight: 500;
      font-size: 0.85rem;
    }

    .form-group input {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 0.9rem 1rem;
      color: #fff;
      font-size: 1rem;
      font-family: inherit;
      transition: all 0.3s;
    }

    .form-group input::placeholder {
      color: #606060;
    }

    .form-group input:focus {
      outline: none;
      border-color: #FF3CAC;
      background: rgba(255, 255, 255, 0.08);
    }

    .password-field {
      position: relative;
    }

    .password-field input {
      width: 100%;
      padding-right: 50px;
    }

    .toggle-password {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #A0A0A0;
      cursor: pointer;
      padding: 0;
      transition: color 0.3s;
    }

    .toggle-password:hover {
      color: #FF3CAC;
    }

    .error-message {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 99, 71, 0.1);
      border: 1px solid rgba(255, 99, 71, 0.3);
      color: #FF6347;
      padding: 0.8rem 1rem;
      border-radius: 10px;
      font-size: 0.85rem;
    }

    .btn-login {
      background: linear-gradient(135deg, #FF3CAC, #784BA0);
      color: #fff;
      border: none;
      padding: 1rem;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 0.5rem;
    }

    .btn-login:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(255, 60, 172, 0.4);
    }

    .btn-login:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .login-footer {
      text-align: center;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .login-footer a {
      color: #A0A0A0;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s;
    }

    .login-footer a:hover {
      color: #34E0B4;
    }
  `]
})
export class AdminLoginComponent {
  email = '';
  senha = '';
  erro = '';
  loading = false;
  mostrarSenha = false;

  constructor(
    private readonly adminAuth: AdminAuthService,
    private readonly router: Router
  ) {
    if (this.adminAuth.isAuthenticated()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  login(): void {
    this.erro = '';
    this.loading = true;

    setTimeout(() => {
      const resultado = this.adminAuth.login(this.email, this.senha);
      
      if (resultado.success) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.erro = resultado.message;
      }
      
      this.loading = false;
    }, 800);
  }
}