import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Aula {
  id: number;
  titulo: string;
  descricao: string;
  thumbnail: string;
  duracao: string;
  nivel: string;
  categoria: string;
  programa: string;
  semana: number;
  dia_semana: string;
  tipo_treino: string;
}

@Component({
  selector: 'app-treino-bimestral',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './treino-bimestral.component.html',
  styleUrls: ['./treino-bimestral.component.scss']
})
export class TreinoBimestralComponent implements OnInit {
  aulas: Aula[] = [];
  aulasFiltradas: Aula[] = [];
  semanaSelecionada = 1;
  totalSemanas = 8; // 8 semanas = 2 meses
  loading = true;
  menuAberto = false;
  aulasConcluidas: number[] = [];
  planoUsuario = '';
  assinaturaAtiva = false;
  acessoNegado = false;

  diasSemana = [
    { dia: 'seg', nome: 'Segunda', tipo: 'cardio', tipoLabel: 'Cardio' },
    { dia: 'ter', nome: 'Terça', tipo: 'pernas_gluteos', tipoLabel: 'Pernas e Glúteos' },
    { dia: 'qua', nome: 'Quarta', tipo: 'corpo_todo', tipoLabel: 'Corpo Todo' },
    { dia: 'qui', nome: 'Quinta', tipo: 'pernas_gluteos', tipoLabel: 'Pernas e Glúteos' },
    { dia: 'sex', nome: 'Sexta', tipo: 'cardio', tipoLabel: 'Cardio' }
  ];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.verificarAcessoECarregar();
    this.carregarConclusoes();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  verificarAcessoECarregar(): void {
    this.http.get<any>('/api/me', { headers: this.getHeaders() }).subscribe({
      next: (user) => {
        this.planoUsuario = user.plano || '';
        const plano = this.planoUsuario.toLowerCase();
        // Acesso permitido para planos: bimestral, anual, vitalicio
        if (plano.includes('bimestral') || plano.includes('anual') || plano.includes('vitalicio') || plano.includes('6 dias')) {
          this.assinaturaAtiva = true;
          this.carregarAulas();
        } else {
          this.acessoNegado = true;
          this.loading = false;
        }
      },
      error: () => {
        this.acessoNegado = true;
        this.loading = false;
      }
    });
  }

  carregarAulas(): void {
    this.http.get<Aula[]>('/api/treinos-bimestral', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.aulas = data || [];
        this.filtrarAulasPorSemana();
        this.loading = false;
      },
      error: (err) => {
        if (err.status === 403) {
          this.acessoNegado = true;
        }
        this.loading = false;
      }
    });
  }

  selecionarSemana(semana: number): void {
    this.semanaSelecionada = semana;
    this.filtrarAulasPorSemana();
  }

  filtrarAulasPorSemana(): void {
    this.aulasFiltradas = this.aulas.filter(a => a.semana === this.semanaSelecionada);
  }

  getAulasDoDia(dia: string): Aula[] {
    return this.aulasFiltradas.filter(a => a.dia_semana === dia);
  }

  abrirVideo(id: number): void {
    this.router.navigate(['/video-player', id]);
  }

  carregarConclusoes(): void {
    this.http.get<{aulasConcluidas: number[]}>('/api/minhas-conclusoes', { headers: this.getHeaders() }).subscribe({
      next: (res) => this.aulasConcluidas = res.aulasConcluidas || [],
      error: () => {}
    });
  }

  isConcluida(aulaId: number): boolean {
    return this.aulasConcluidas.includes(aulaId);
  }

  getProgressoSemana(): number {
    if (this.aulasFiltradas.length === 0) return 0;
    const concluidas = this.aulasFiltradas.filter(a => this.isConcluida(a.id)).length;
    return Math.round((concluidas / this.aulasFiltradas.length) * 100);
  }

  getSemanas(): number[] {
    return Array.from({ length: this.totalSemanas }, (_, i) => i + 1);
  }

  irParaHub(): void {
    this.router.navigate(['/hub']);
  }

  irParaPlanos(): void {
    this.router.navigate(['/planos']);
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    this.router.navigate(['/login']);
  }
}
