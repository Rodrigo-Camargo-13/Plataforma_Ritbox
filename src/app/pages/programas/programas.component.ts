import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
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

interface Programa {
  id: string;
  nome: string;
  semanas: number;
  descricao: string;
  liberado: boolean;
}

@Component({
  selector: 'app-programas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './programas.component.html',
  styleUrls: ['./programas.component.scss']
})
export class ProgramasComponent implements OnInit {
  programas: Programa[] = [];
  programaSelecionado = '';
  programaFixo = '';
  semanaSelecionada = 1;
  aulas: Aula[] = [];
  aulasFiltradas: Aula[] = [];
  loading = true;
  totalSemanas = 4;
  menuAberto = false;
  aulasConcluidas: number[] = [];
  planoUsuario = '';
  assinaturaAtiva = false;
  mostrarUpgrade = false;
  modoHub = false;

  diasSemana = [
    { dia: 'seg', nome: 'Segunda', tipo: 'cardio', tipoLabel: 'Cardio' },
    { dia: 'ter', nome: 'Terça', tipo: 'pernas_gluteos', tipoLabel: 'Pernas e Glúteos' },
    { dia: 'qua', nome: 'Quarta', tipo: 'corpo_todo', tipoLabel: 'Corpo Todo' },
    { dia: 'qui', nome: 'Quinta', tipo: 'pernas_gluteos', tipoLabel: 'Pernas e Glúteos' },
    { dia: 'sex', nome: 'Sexta', tipo: 'cardio', tipoLabel: 'Cardio' }
  ];

  constructor(
    private http: HttpClient, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['programa']) {
        this.programaFixo = params['programa'];
        this.modoHub = true;
      }
      this.carregarProgramas();
    });
    this.carregarConclusoes();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarProgramas(): void {
    this.http.get<{programas: Programa[], plano: string, assinaturaAtiva: boolean}>('/api/programas', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.programas = data.programas || [];
        this.planoUsuario = data.plano || '';
        this.assinaturaAtiva = data.assinaturaAtiva;
        
        if (this.programaFixo) {
          this.selecionarPrograma(this.programaFixo);
        } else if (this.programas.length > 0) {
          const liberados = this.programas.filter(p => p.liberado);
          if (liberados.length > 0) {
            this.selecionarPrograma(liberados[liberados.length - 1].id);
          }
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.assinaturaAtiva = false;
      }
    });
  }

  selecionarPrograma(programaId: string): void {
    const programa = this.programas.find(p => p.id === programaId);
    if (programa && !programa.liberado) {
      this.mostrarUpgrade = true;
      return;
    }
    
    this.mostrarUpgrade = false;
    this.programaSelecionado = programaId;
    this.semanaSelecionada = 1;
    
    if (programaId === '5dias') this.totalSemanas = 1;
    else if (programaId === '21dias') this.totalSemanas = 3;
    else this.totalSemanas = 4;
    
    this.carregarAulas();
  }

  selecionarSemana(semana: number): void {
    this.semanaSelecionada = semana;
    this.filtrarAulasPorSemana();
  }

  carregarAulas(): void {
    this.loading = true;
    this.http.get<Aula[]>('/api/programas/' + this.programaSelecionado + '/aulas', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.aulas = data;
        this.filtrarAulasPorSemana();
        this.loading = false;
      },
      error: (err) => {
        if (err.status === 403) {
          this.mostrarUpgrade = true;
        }
        this.loading = false;
      }
    });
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

  getNomePrograma(): string {
    const prog = this.programas.find(p => p.id === this.programaSelecionado);
    return prog ? prog.nome : '';
  }

  isProgramaLiberado(programaId: string): boolean {
    const prog = this.programas.find(p => p.id === programaId);
    return prog ? prog.liberado : false;
  }

  fecharUpgrade(): void {
    this.mostrarUpgrade = false;
  }

  irParaPlanos(): void {
    this.router.navigate(['/planos']);
  }

  irParaHub(): void {
    this.router.navigate(['/hub']);
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    this.router.navigate(['/login']);
  }
}
