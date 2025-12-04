import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AlunasService, Aluna } from '../../services/alunas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-gerenciar-alunas',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="admin-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2 class="logo">Gabi<span>Fit</span></h2>
          <span class="admin-label">ADMIN</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            Dashboard
          </a>
          <a routerLink="/admin/aulas" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            Gerenciar Aulas
          </a>
          <a routerLink="/admin/alunas" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            Gerenciar Alunas
          </a>
          <a routerLink="/admin/nova-aula" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Nova Aula
          </a>
        </nav>
        <div class="sidebar-footer">
          <div class="admin-info">
            <div class="admin-avatar">GK</div>
            <div class="admin-details">
              <span class="admin-name">{{ adminNome }}</span>
              <span class="admin-email">{{ adminEmail }}</span>
            </div>
          </div>
          <button class="btn-logout" (click)="logout()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sair
          </button>
        </div>
      </aside>

      <main class="main-content">
        <header class="content-header">
          <div>
            <h1>Gerenciar Alunas</h1>
            <p>{{ stats.total }} alunas cadastradas</p>
          </div>
        </header>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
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
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.ativas }}</span>
              <span class="stat-label">Ativas</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.inativas }}</span>
              <span class="stat-label">Inativas</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon pink">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/>
                <line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.novasSemana }}</span>
              <span class="stat-label">Novas esta Semana</span>
            </div>
          </div>
        </div>

        <div class="filters-bar">
          <div class="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" [(ngModel)]="termoBusca" (ngModelChange)="filtrar()" placeholder="Buscar por nome ou email...">
          </div>
          <select [(ngModel)]="filtroStatus" (ngModelChange)="filtrar()">
            <option value="">Todos os status</option>
            <option value="ativa">Ativas</option>
            <option value="inativa">Inativas</option>
          </select>
          <select [(ngModel)]="filtroProvider" (ngModelChange)="filtrar()">
            <option value="">Todos os métodos</option>
            <option value="email">Email</option>
            <option value="google">Google</option>
            <option value="facebook">Facebook</option>
          </select>
          <button *ngIf="temFiltrosAtivos" class="btn-limpar" (click)="limparFiltros()">Limpar filtros</button>
        </div>

        <div class="alunas-table" *ngIf="alunasFiltradas.length > 0">
          <div class="table-header">
            <span>Aluna</span><span>Método</span><span>Status</span><span>Cadastro</span><span>Último Acesso</span><span>Ações</span>
          </div>
          <div class="table-row" *ngFor="let aluna of alunasFiltradas">
            <div class="aluna-info">
              <div class="avatar" [style.background]="getAvatarColor(aluna.nome)">{{ getInitials(aluna.nome) }}</div>
              <div>
                <span class="aluna-nome">{{ aluna.nome }}</span>
                <span class="aluna-email">{{ aluna.email }}</span>
              </div>
            </div>
            <span class="provider-badge" [class]="aluna.provider">{{ aluna.provider || 'email' }}</span>
            <span class="status-badge" [class.ativa]="aluna.ativa" [class.inativa]="!aluna.ativa">
              {{ aluna.ativa ? 'Ativa' : 'Inativa' }}
            </span>
            <span class="data">{{ formatarData(aluna.criado_em) }}</span>
            <span class="data">{{ aluna.ultimo_acesso ? formatarData(aluna.ultimo_acesso) : 'Nunca' }}</span>
            <div class="acoes">
              <button class="btn-icon" (click)="toggleStatus(aluna)" [title]="aluna.ativa ? 'Desativar' : 'Ativar'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
              <button class="btn-icon delete" (click)="confirmarExclusao(aluna)" title="Excluir">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="alunasFiltradas.length === 0">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          </svg>
          <h3>{{ alunas.length === 0 ? 'Nenhuma aluna cadastrada' : 'Nenhum resultado encontrado' }}</h3>
          <p *ngIf="alunas.length === 0">As alunas aparecerão aqui quando se cadastrarem.</p>
          <button *ngIf="temFiltrosAtivos" class="btn-secondary" (click)="limparFiltros()">Limpar filtros</button>
        </div>
      </main>
    </div>

    <div class="modal-overlay" *ngIf="mostrarModal" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Excluir Aluna?</h3>
        <p *ngIf="alunaParaExcluir">Tem certeza que deseja excluir <strong>{{ alunaParaExcluir.nome }}</strong>?</p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-cancelar" (click)="fecharModal()">Cancelar</button>
          <button class="btn-excluir" (click)="executarExclusao()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gerenciar-alunas.component.scss']
})
export class GerenciarAlunasComponent implements OnInit {
  alunas: Aluna[] = [];
  alunasFiltradas: Aluna[] = [];
  termoBusca = '';
  filtroStatus = '';
  filtroProvider = '';
  
  stats = { total: 0, ativas: 0, inativas: 0, novasSemana: 0 };
  
  mostrarModal = false;
  alunaParaExcluir: Aluna | null = null;

  adminNome = '';
  adminEmail = '';

  constructor(
    private readonly alunasService: AlunasService,
    private readonly adminAuth: AdminAuthService
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.carregarDados();
  }

  carregarDados(): void {
    this.alunasService.getTodasAlunas().subscribe({
      next: (alunas) => {
        this.alunas = alunas;
        this.calcularStats();
        this.filtrar();
      },
      error: (err) => console.error('Erro ao carregar alunas:', err)
    });
  }

  calcularStats(): void {
    const agora = new Date();
    const umaSemanaAtras = new Date(agora.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    this.stats = {
      total: this.alunas.length,
      ativas: this.alunas.filter(a => a.ativa).length,
      inativas: this.alunas.filter(a => !a.ativa).length,
      novasSemana: this.alunas.filter(a => new Date(a.criado_em) > umaSemanaAtras).length
    };
  }

  filtrar(): void {
    this.alunasFiltradas = this.alunas.filter(a => {
      const matchBusca = !this.termoBusca || 
        a.nome.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        a.email.toLowerCase().includes(this.termoBusca.toLowerCase());
      const matchStatus = !this.filtroStatus || 
        (this.filtroStatus === 'ativa' && a.ativa) ||
        (this.filtroStatus === 'inativa' && !a.ativa);
      const matchProvider = !this.filtroProvider || a.provider === this.filtroProvider;
      return matchBusca && matchStatus && matchProvider;
    });
  }

  limparFiltros(): void {
    this.termoBusca = '';
    this.filtroStatus = '';
    this.filtroProvider = '';
    this.filtrar();
  }

  get temFiltrosAtivos(): boolean {
    return !!(this.termoBusca || this.filtroStatus || this.filtroProvider);
  }

  toggleStatus(aluna: Aluna): void {
    this.alunasService.toggleAlunaAtiva(aluna.id).subscribe({
      next: () => this.carregarDados(),
      error: (err) => console.error('Erro ao alterar status:', err)
    });
  }

  confirmarExclusao(aluna: Aluna): void {
    this.alunaParaExcluir = aluna;
    this.mostrarModal = true;
  }

  executarExclusao(): void {
    if (this.alunaParaExcluir) {
      this.alunasService.removerAluna(this.alunaParaExcluir.id).subscribe({
        next: () => {
          this.carregarDados();
          this.fecharModal();
        },
        error: (err) => console.error('Erro ao excluir:', err)
      });
    }
  }

  fecharModal(): void {
    this.mostrarModal = false;
    this.alunaParaExcluir = null;
  }

  formatarData(data: Date | undefined): string {
    if (!data) return '-';
    return new Date(data).toLocaleDateString('pt-BR');
  }

  getInitials(nome: string): string {
    const partes = nome.split(' ');
    if (partes.length >= 2) {
      return (partes[0][0] + partes.at(-1)![0]).toUpperCase();
    }
    return nome.substring(0, 2).toUpperCase();
  }

  getAvatarColor(nome: string): string {
    const cores = [
      'linear-gradient(135deg, #FF3CAC, #784BA0)',
      'linear-gradient(135deg, #34E0B4, #2575FC)',
      'linear-gradient(135deg, #FF9F40, #FF3CAC)',
      'linear-gradient(135deg, #2575FC, #34E0B4)',
      'linear-gradient(135deg, #784BA0, #2575FC)'
    ];
    let hash = 0;
    for (let i = 0; i < nome.length; i++) {
      hash = nome.codePointAt(i)! + ((hash << 5) - hash);
    }
    return cores[Math.abs(hash) % cores.length];
  }

  logout(): void {
    this.adminAuth.logout();
  }
}