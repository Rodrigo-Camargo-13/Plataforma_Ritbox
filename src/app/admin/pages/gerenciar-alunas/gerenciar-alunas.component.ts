import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AlunasService, Aluna } from '../../services/alunas.service';

@Component({
  selector: 'app-gerenciar-alunas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-container">
      <!-- SIDEBAR -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2 class="logo">Gabi<span>Fit</span></h2>
          <span class="admin-label">ADMIN</span>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
            Dashboard
          </a>
          <a routerLink="/admin/aulas" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            Gerenciar Aulas
          </a>
          <a routerLink="/admin/alunas" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Gerenciar Alunas
          </a>
          <a routerLink="/admin/nova-aula" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Nova Aula
          </a>
        </nav>

        <div class="sidebar-footer">
          <button class="btn-logout" (click)="logout()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sair
          </button>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="main-content">
        <header class="content-header">
          <div>
            <h1>Gerenciar Alunas</h1>
            <p>{{ stats.total }} alunas cadastradas</p>
          </div>
        </header>

        <!-- STATS CARDS -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.total }}</span>
              <span class="stat-label">Total de Alunas</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.ativas }}</span>
              <span class="stat-label">Alunas Ativas</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.inativas }}</span>
              <span class="stat-label">Alunas Inativas</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon pink">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.novasSemana }}</span>
              <span class="stat-label">Novas esta Semana</span>
            </div>
          </div>
        </div>

        <!-- FILTROS -->
        <div class="filters-bar">
          <div class="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              [(ngModel)]="termoBusca" 
              (input)="filtrarAlunas()"
              placeholder="Buscar por nome ou email...">
          </div>

          <div class="filter-group">
            <select [(ngModel)]="filtroStatus" (change)="filtrarAlunas()">
              <option value="">Todos os Status</option>
              <option value="ativa">Ativas</option>
              <option value="inativa">Inativas</option>
            </select>

            <select [(ngModel)]="filtroProvider" (change)="filtrarAlunas()">
              <option value="">Todos os Métodos</option>
              <option value="email">Email/Senha</option>
              <option value="google">Google</option>
              <option value="facebook">Facebook</option>
            </select>
          </div>

          <button class="btn-clear" *ngIf="temFiltrosAtivos" (click)="limparFiltros()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Limpar
          </button>
        </div>

        <!-- TABELA -->
        <div class="alunas-table" *ngIf="alunasFiltradas.length > 0">
          <div class="table-header">
            <span class="col-aluna">Aluna</span>
            <span class="col-provider">Método</span>
            <span class="col-status">Status</span>
            <span class="col-data">Cadastro</span>
            <span class="col-acesso">Último Acesso</span>
            <span class="col-acoes">Ações</span>
          </div>

          <div class="table-row" *ngFor="let aluna of alunasFiltradas">
            <div class="col-aluna aluna-info">
              <div class="aluna-avatar" [style.background]="getAvatarColor(aluna.nome)">
                {{ getInitials(aluna.nome) }}
              </div>
              <div>
                <span class="aluna-nome">{{ aluna.nome }}</span>
                <span class="aluna-email">{{ aluna.email }}</span>
              </div>
            </div>

            <span class="col-provider">
              <span class="provider-badge" [class]="aluna.provider">
                <svg *ngIf="aluna.provider === 'email'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <svg *ngIf="aluna.provider === 'google'" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <svg *ngIf="aluna.provider === 'facebook'" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                {{ aluna.provider === 'email' ? 'Email' : aluna.provider === 'google' ? 'Google' : 'Facebook' }}
              </span>
            </span>

            <span class="col-status">
              <span class="status-badge" [class.ativa]="aluna.ativa" [class.inativa]="!aluna.ativa">
                {{ aluna.ativa ? 'Ativa' : 'Inativa' }}
              </span>
            </span>

            <span class="col-data">{{ formatarData(aluna.criadoEm) }}</span>

            <span class="col-acesso">{{ aluna.ultimoAcesso ? formatarData(aluna.ultimoAcesso) : 'Nunca' }}</span>

            <div class="col-acoes acoes">
              <button class="btn-icon" (click)="toggleStatus(aluna)" [title]="aluna.ativa ? 'Desativar' : 'Ativar'">
                <svg *ngIf="aluna.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg *ngIf="!aluna.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
              <button class="btn-icon danger" (click)="confirmarExclusao(aluna)" title="Excluir">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- EMPTY STATE -->
        <div class="empty-state" *ngIf="alunasFiltradas.length === 0">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <h3>{{ temFiltrosAtivos ? 'Nenhum resultado encontrado' : 'Nenhuma aluna cadastrada' }}</h3>
          <p>{{ temFiltrosAtivos ? 'Tente ajustar os filtros' : 'As alunas aparecerão aqui quando se cadastrarem' }}</p>
          <button *ngIf="temFiltrosAtivos" class="btn-secondary" (click)="limparFiltros()">Limpar Filtros</button>
        </div>
      </main>
    </div>

    <!-- MODAL DE EXCLUSÃO -->
    <div class="modal-overlay" *ngIf="mostrarModal" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <h3>Excluir Aluna?</h3>
        <p>Tem certeza que deseja excluir <strong>{{ alunaParaExcluir?.nome }}</strong>?</p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="executarExclusao()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gerenciar-alunas.component.scss']
})
export class GerenciarAlunasComponent implements OnInit {
  alunas: Aluna[] = [];
  alunasFiltradas: Aluna[] = [];
  stats = { total: 0, ativas: 0, inativas: 0, novasSemana: 0 };

  termoBusca = '';
  filtroStatus = '';
  filtroProvider = '';

  mostrarModal = false;
  alunaParaExcluir: Aluna | null = null;

  constructor(
    private readonly adminAuth: AdminAuthService,
    private readonly alunasService: AlunasService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.alunas = this.alunasService.getTodasAlunas();
    this.stats = this.alunasService.getEstatisticas();
    this.filtrarAlunas();
  }

  get temFiltrosAtivos(): boolean {
    return this.termoBusca !== '' || this.filtroStatus !== '' || this.filtroProvider !== '';
  }

  filtrarAlunas(): void {
    this.alunasFiltradas = this.alunas.filter(aluna => {
      const matchBusca = this.termoBusca === '' ||
        aluna.nome.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        aluna.email.toLowerCase().includes(this.termoBusca.toLowerCase());

      const matchStatus = this.filtroStatus === '' ||
        (this.filtroStatus === 'ativa' && aluna.ativa) ||
        (this.filtroStatus === 'inativa' && !aluna.ativa);

      const matchProvider = this.filtroProvider === '' || aluna.provider === this.filtroProvider;

      return matchBusca && matchStatus && matchProvider;
    });
  }

  limparFiltros(): void {
    this.termoBusca = '';
    this.filtroStatus = '';
    this.filtroProvider = '';
    this.filtrarAlunas();
  }

  formatarData(data: Date): string {
    if (!data) return '-';
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR');
  }

  getInitials(nome: string): string {
    if (!nome) return '?';
    const parts = nome.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return nome.substring(0, 2).toUpperCase();
  }

  getAvatarColor(nome: string): string {
    const colors = [
      'linear-gradient(135deg, #FF3CAC, #784BA0)',
      'linear-gradient(135deg, #34E0B4, #2575FC)',
      'linear-gradient(135deg, #FF9F40, #FF3CAC)',
      'linear-gradient(135deg, #2575FC, #34E0B4)',
      'linear-gradient(135deg, #784BA0, #2575FC)'
    ];
    
    let hash = 0;
    for (let i = 0; i < nome.length; i++) {
      hash = nome.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    return colors[Math.abs(hash) % colors.length];
  }

  toggleStatus(aluna: Aluna): void {
    this.alunasService.toggleAlunaAtiva(aluna.id);
    this.carregarDados();
  }

  confirmarExclusao(aluna: Aluna): void {
    this.alunaParaExcluir = aluna;
    this.mostrarModal = true;
  }

  fecharModal(): void {
    this.mostrarModal = false;
    this.alunaParaExcluir = null;
  }

  executarExclusao(): void {
    if (this.alunaParaExcluir) {
      this.alunasService.removerAluna(this.alunaParaExcluir.id);
      this.carregarDados();
    }
    this.fecharModal();
  }

  logout(): void {
    this.adminAuth.logout();
  }
}