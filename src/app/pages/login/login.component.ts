import { Component } from '@angular/core';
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
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private readonly router: Router,
    private readonly alunasService: AlunasService
  ) {
    // Se já está logado, redireciona
    if (this.alunasService.isLoggedIn()) {
      this.router.navigate(['/meus-treinos']);
    }
  }

  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    // Validar campos
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Email inválido';
      return;
    }

    this.isLoading = true;

    // Login usando o serviço
    setTimeout(() => {
      const resultado = this.alunasService.login(this.email, this.password);

      if (resultado.success) {
        this.successMessage = 'Login realizado com sucesso!';
        
        // Redirecionar para meus treinos
        setTimeout(() => {
          this.router.navigate(['/meus-treinos']);
        }, 800);
      } else {
        this.errorMessage = resultado.message;
      }

      this.isLoading = false;
    }, 800);
  }

  loginWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    // Simular login com Google (em produção, integrar Firebase Auth)
    setTimeout(() => {
      // Em produção, esses dados viriam do Google OAuth
      const googleEmail = 'usuario@gmail.com';
      const googleNome = 'Usuário Google';

      const resultado = this.alunasService.loginSocial(googleEmail, googleNome, 'google');

      if (resultado.success) {
        this.router.navigate(['/meus-treinos']);
      } else {
        this.errorMessage = resultado.message;
      }

      this.isLoading = false;
    }, 1500);
  }

  loginWithFacebook() {
    this.isLoading = true;
    this.errorMessage = '';

    // Simular login com Facebook (em produção, integrar Firebase Auth)
    setTimeout(() => {
      // Em produção, esses dados viriam do Facebook OAuth
      const fbEmail = 'usuario@facebook.com';
      const fbNome = 'Usuário Facebook';

      const resultado = this.alunasService.loginSocial(fbEmail, fbNome, 'facebook');

      if (resultado.success) {
        this.router.navigate(['/meus-treinos']);
      } else {
        this.errorMessage = resultado.message;
      }

      this.isLoading = false;
    }, 1500);
  }

  // Navegar para página de recuperação de senha
  goToRecuperarSenha() {
    this.router.navigate(['/recuperacao-senha']);
  }
}