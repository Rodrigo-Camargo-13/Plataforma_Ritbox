import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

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

  constructor(private readonly router: Router) {}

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

    setTimeout(() => {
      this.isLoading = false;
      this.emailSent = true;
      this.successMessage = 'E-mail enviado com sucesso! Verifique sua caixa de entrada.';
    }, 1500);
  }

  resendEmail() {
    this.isLoading = true;
    this.successMessage = '';

    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'E-mail reenviado com sucesso!';
    }, 1500);
  }

  backToLogin() {
    this.router.navigate(['/login']);
  }
}