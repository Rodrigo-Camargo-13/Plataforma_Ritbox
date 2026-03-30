import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-recuperar-senha',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './recuperar-senha.component.html',
  styleUrl: './recuperar-senha.component.scss'
})
export class RecuperarSenhaComponent {
  email: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  emailSent: boolean = false;
  menuOpen: boolean = false;

  constructor(
    private readonly router: Router,
    private readonly http: HttpClient
  ) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email) {
      this.errorMessage = 'Por favor, informe seu e-mail';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'E-mail inválido';
      return;
    }

    this.isLoading = true;

    this.http.post<{success: boolean; message: string}>('/api/recuperar-senha', { email: this.email }).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.emailSent = true;
        this.successMessage = res.message || 'E-mail enviado com sucesso! Verifique sua caixa de entrada.';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erro ao enviar e-mail. Tente novamente.';
      }
    });
  }

  resendEmail() {
    this.isLoading = true;
    this.successMessage = '';

    this.http.post<{success: boolean; message: string}>('/api/recuperar-senha', { email: this.email }).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'E-mail reenviado com sucesso!';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erro ao reenviar e-mail.';
      }
    });
  }

  backToLogin() {
    this.router.navigate(['/login']);
  }
}
