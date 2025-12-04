import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AlunasService } from '../../admin/services/alunas.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  menuOpen: boolean = false;

  constructor(
    private readonly router: Router,
    private readonly alunasService: AlunasService
  ) {}

  ngOnInit(): void {
    if (this.alunasService.isLoggedIn()) {
      this.router.navigate(['/meus-treinos']);
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Email inválido';
      return;
    }

    this.isLoading = true;

    this.alunasService.login(this.email, this.password).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Login realizado com sucesso!';
          setTimeout(() => {
            this.router.navigate(['/meus-treinos']);
          }, 800);
        } else {
          this.errorMessage = response.message;
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Erro ao fazer login. Tente novamente.';
        this.isLoading = false;
      }
    });
  }

  loginWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    const googleEmail = 'usuario@gmail.com';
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
        this.errorMessage = error.error?.message || 'Erro ao fazer login com Google.';
        this.isLoading = false;
      }
    });
  }

  loginWithFacebook() {
    this.isLoading = true;
    this.errorMessage = '';

    const fbEmail = 'usuario@facebook.com';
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
        this.errorMessage = error.error?.message || 'Erro ao fazer login com Facebook.';
        this.isLoading = false;
      }
    });
  }

  goToRecuperarSenha() {
    this.router.navigate(['/recuperacao-senha']);
  }
}