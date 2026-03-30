import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-redefinir-senha',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './redefinir-senha.component.html',
  styleUrls: ['./redefinir-senha.component.scss']
})
export class RedefinirSenhaComponent implements OnInit {
  token: string = '';
  novaSenha: string = '';
  confirmarSenha: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  senhaAlterada: boolean = false;

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly http: HttpClient
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      if (!this.token) {
        this.errorMessage = 'Token inválido ou expirado.';
      }
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.novaSenha || !this.confirmarSenha) {
      this.errorMessage = 'Preencha todos os campos';
      return;
    }

    if (this.novaSenha.length < 6) {
      this.errorMessage = 'A senha deve ter no mínimo 6 caracteres';
      return;
    }

    if (this.novaSenha !== this.confirmarSenha) {
      this.errorMessage = 'As senhas não conferem';
      return;
    }

    this.isLoading = true;

    this.http.post<{success: boolean; message: string}>('/api/redefinir-senha', {
      token: this.token,
      novaSenha: this.novaSenha
    }).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.senhaAlterada = true;
        this.successMessage = res.message || 'Senha alterada com sucesso!';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erro ao redefinir senha. Token pode estar expirado.';
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
