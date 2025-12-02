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

  constructor(
    private readonly router: Router,
    private readonly alunasService: AlunasService
  ) {}

  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    // Validar campos
    if (!this.nome || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Email inválido';
      return;
    }

    // Validar senha (mínimo 6 caracteres)
    if (this.password.length < 6) {
      this.errorMessage = 'Senha deve ter no mínimo 6 caracteres';
      return;
    }

    // Validar senhas iguais
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'As senhas não coincidem';
      return;
    }

    this.isLoading = true;

    // Cadastrar usando o serviço
    setTimeout(() => {
      const resultado = this.alunasService.cadastrarAluna({
        nome: this.nome,
        email: this.email,
        senha: this.password,
        provider: 'email'
      });

      if (resultado.success) {
        this.successMessage = 'Cadastro realizado com sucesso!';
        
        // Redirecionar para meus treinos após 1 segundo
        setTimeout(() => {
          this.router.navigate(['/meus-treinos']);
        }, 1000);
      } else {
        this.errorMessage = resultado.message;
      }

      this.isLoading = false;
    }, 800);
  }

  cadastroWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    // Simular login com Google (em produção, integrar Firebase Auth)
    setTimeout(() => {
      // Em produção, o email viria do Google OAuth
      const googleEmail = 'usuario' + Date.now() + '@gmail.com';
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

  cadastroWithFacebook() {
    this.isLoading = true;
    this.errorMessage = '';

    // Simular login com Facebook (em produção, integrar Firebase Auth)
    setTimeout(() => {
      // Em produção, o email viria do Facebook OAuth
      const fbEmail = 'usuario' + Date.now() + '@facebook.com';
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
}