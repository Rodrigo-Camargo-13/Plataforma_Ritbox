import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AlunasService } from '../../admin/services/alunas.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  nome: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  menuOpen: boolean = false;

  constructor(
    private readonly router: Router,
    private readonly alunasService: AlunasService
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

    if (!this.nome || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Email inválido';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Senha deve ter no mínimo 6 caracteres';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'As senhas não coincidem';
      return;
    }

    this.isLoading = true;

    this.alunasService.cadastrar({
      nome: this.nome,
      email: this.email,
      senha: this.password
    }).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Cadastro realizado com sucesso!';
          setTimeout(() => {
            this.router.navigate(['/meus-treinos']);
          }, 1000);
        } else {
          this.errorMessage = response.message;
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Erro ao cadastrar. Tente novamente.';
        this.isLoading = false;
      }
    });
  }

  cadastroWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    const googleEmail = 'usuario' + Date.now() + '@gmail.com';
    const googleNome = 'Usuário Google';

    this.alunasService.loginSocial(googleEmail, googleNome, 'google').subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/meus-treinos']);
        } else {
          this.errorMessage = response.message;
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Erro ao cadastrar com Google.';
        this.isLoading = false;
      }
    });
  }

  cadastroWithFacebook() {
    this.isLoading = true;
    this.errorMessage = '';

    const fbEmail = 'usuario' + Date.now() + '@facebook.com';
    const fbNome = 'Usuário Facebook';

    this.alunasService.loginSocial(fbEmail, fbNome, 'facebook').subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/meus-treinos']);
        } else {
          this.errorMessage = response.message;
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Erro ao cadastrar com Facebook.';
        this.isLoading = false;
      }
    });
  }
}