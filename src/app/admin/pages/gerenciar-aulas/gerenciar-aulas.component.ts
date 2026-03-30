import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AulasService, Aula } from '../../services/aulas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-gerenciar-aulas',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="admin-container">
      <!-- MOBILE HEADER -->
      <header class="mobile-header">
        <button class="menu-toggle" (click)="toggleMenu()">
          <svg *ngIf="!menuAberto" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          <svg *ngIf="menuAberto" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <h2 class="mobile-logo">Gabi<span>Fit</span></h2>
        <span class="admin-badge">ADMIN</span>
      </header>

      <!-- OVERLAY -->
      <div class="overlay" [class.active]="menuAberto" (click)="fecharMenu()"></div>

      <!-- SIDEBAR -->
      <aside class="sidebar" [class.open]="menuAberto">
        <div class="sidebar-header">
          <h2 class="logo">Gabi<span>Fit</span></h2>
          <span class="admin-label">ADMIN</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/aulas" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            <span>Gerenciar Aulas</span>
          </a>
          <a routerLink="/admin/alunas" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>Gerenciar Alunas</span>
          </a>
          <a routerLink="/admin/nova-aula" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span>Nova Aula</span>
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
            <span>Sair</span>
          </button>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="main-content">
        <header class="content-header">
          <div>
            <h1>Gerenciar Aulas</h1>
            <p>{{ aulas.length }} aulas cadastradas</p>
          </div>
          <a routerLink="/admin/nova-aula" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Nova Aula
          </a>
        </header>

        <div class="filters-bar">
          <div class="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" [(ngModel)]="termoBusca" (ngModelChange)="filtrar()" placeholder="Buscar aulas...">
          </div>
          <div class="filter-group">
            <select [(ngModel)]="filtroNivel" (ngModelChange)="filtrar()">
              <option value="">Todos os níveis</option>
              <option value="Iniciante">Iniciante</option>
              <option value="Intermediario">Intermediário</option>
              <option value="Avancado">Avançado</option>
            </select>
            <select [(ngModel)]="filtroModulo" (ngModelChange)="filtrar()">
              <option value="">Todos os módulos</option>
              <option value="30dias">30 Dias</option>
              <option value="21dias">21 Dias</option>
              <option value="5dias">5 Dias</option>
              <option value="treino_academia">Academia</option>
              <option value="treino_bimestral">Bimestral</option>
              <option value="treino_abdomen">Abdômen</option>
              <option value="cardapio">Cardápio</option>
              <option value="campanha">Campanha</option>
            </select>
            <select [(ngModel)]="filtroStatus" (ngModelChange)="filtrar()">
              <option value="">Todos os status</option>
              <option value="ativa">Ativas</option>
              <option value="inativa">Inativas</option>
            </select>
          </div>
          <button *ngIf="temFiltrosAtivos" class="btn-clear" (click)="limparFiltros()">Limpar filtros</button>
        </div>

        <div class="bulk-actions" *ngIf="aulasSelecionadas.length > 0">
          <span class="selected-count">{{ aulasSelecionadas.length }} selecionadas</span>
          <div class="bulk-buttons">
            <button class="btn-bulk" (click)="ativarSelecionadas()">Ativar</button>
            <button class="btn-bulk" (click)="desativarSelecionadas()">Desativar</button>
            <button class="btn-bulk danger" (click)="confirmarExclusaoMultipla()">Excluir</button>
          </div>
        </div>

        <div class="aulas-table" *ngIf="aulasFiltradas.length > 0">
          <div class="table-header">
            <label class="checkbox-cell">
              <input type="checkbox" [checked]="todasSelecionadas" (change)="selecionarTodas()">
              <span class="checkmark"></span>
            </label>
            <span>Aula</span>
            <span class="col-nivel">Nível</span>
            <span>Status</span>
            <span class="col-modulo">Módulo</span>
            <span class="col-data">Data</span>
            <span>Ações</span>
          </div>
          <div class="table-row" *ngFor="let aula of aulasFiltradas">
            <label class="checkbox-cell">
              <input type="checkbox" [checked]="aulasSelecionadas.includes(aula.id)" (change)="toggleSelecao(aula.id)">
              <span class="checkmark"></span>
            </label>
            <div class="aula-info">
              <img [src]="aula.thumbnail" [alt]="aula.titulo">
              <div>
                <span class="aula-titulo">{{ aula.titulo }}</span>
                <span class="aula-duracao">{{ aula.duracao }}</span>
              </div>
            </div>
            <span class="nivel-badge col-nivel" [class]="aula.nivel.toLowerCase()">{{ aula.nivel }}</span>
            <span class="status-badge" [class.ativa]="aula.ativa" [class.inativa]="!aula.ativa">
              {{ aula.ativa ? 'Ativa' : 'Inativa' }}
            </span>
            <span class="modulo-badge col-modulo">{{ formatarModulo(aula.programa) }}</span>
            <span class="data col-data">{{ formatarData(aula.criado_em) }}</span>
            <div class="acoes">
              <button class="btn-icon" (click)="editarAula(aula.id)" title="Editar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn-icon" (click)="toggleStatus(aula)" [title]="aula.ativa ? 'Desativar' : 'Ativar'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
              <button class="btn-icon danger" (click)="confirmarExclusao(aula)" title="Excluir">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="aulasFiltradas.length === 0">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          <h3>{{ aulas.length === 0 ? 'Nenhuma aula cadastrada' : 'Nenhum resultado encontrado' }}</h3>
          <p *ngIf="aulas.length === 0">Comece adicionando sua primeira aula!</p>
          <a *ngIf="aulas.length === 0" routerLink="/admin/nova-aula" class="btn-primary">Adicionar Aula</a>
          <button *ngIf="temFiltrosAtivos" class="btn-secondary" (click)="limparFiltros()">Limpar filtros</button>
        </div>
      </main>
    </div>

    <!-- MODAL EXCLUIR -->
    <div class="modal-overlay" *ngIf="mostrarModal" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Excluir {{ modoExclusao === 'multipla' ? aulasSelecionadas.length + ' aulas' : 'aula' }}?</h3>
        <p *ngIf="modoExclusao === 'unica' && aulaParaExcluir">
          Tem certeza que deseja excluir <strong>{{ aulaParaExcluir.titulo }}</strong>?
        </p>
        <p *ngIf="modoExclusao === 'multipla'">
          Tem certeza que deseja excluir {{ aulasSelecionadas.length }} aulas selecionadas?
        </p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="executarExclusao()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gerenciar-aulas.component.scss']
})
export class GerenciarAulasComponent implements OnInit {
  aulas: Aula[] = [];
  aulasFiltradas: Aula[] = [];
  termoBusca = '';
  filtroNivel = '';
  filtroStatus = '';
  filtroModulo = '';
  aulasSelecionadas: number[] = [];
  mostrarModal = false;
  aulaParaExcluir: Aula | null = null;
  modoExclusao: 'unica' | 'multipla' = 'unica';
  adminNome = '';
  adminEmail = '';
  menuAberto = false;

  constructor(
    private readonly aulasService: AulasService,
    private readonly adminAuth: AdminAuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.carregarDados();
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  carregarDados(): void {
    this.aulasService.getTodasAulas().subscribe({
      next: (aulas) => {
        this.aulas = aulas;
        this.filtrar();
      },
      error: (err) => console.error('Erro ao carregar aulas:', err)
    });
  }

  filtrar(): void {
    this.aulasFiltradas = this.aulas.filter(a => {
      const matchBusca = !this.termoBusca || 
        a.titulo.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        a.descricao.toLowerCase().includes(this.termoBusca.toLowerCase());
      const matchNivel = !this.filtroNivel || a.nivel === this.filtroNivel;
      const matchStatus = !this.filtroStatus || 
        (this.filtroStatus === 'ativa' && a.ativa) ||
        (this.filtroStatus === 'inativa' && !a.ativa);
      const matchModulo = !this.filtroModulo || a.programa === this.filtroModulo;
      return matchBusca && matchNivel && matchStatus && matchModulo;
    });
  }

  limparFiltros(): void {
    this.termoBusca = '';
    this.filtroNivel = '';
    this.filtroStatus = '';
    this.filtroModulo = '';
    this.filtrar();
  }

  get temFiltrosAtivos(): boolean {
    return !!(this.termoBusca || this.filtroNivel || this.filtroStatus);
  }

  toggleSelecao(id: number): void {
    const index = this.aulasSelecionadas.indexOf(id);
    if (index > -1) {
      this.aulasSelecionadas.splice(index, 1);
    } else {
      this.aulasSelecionadas.push(id);
    }
  }

  selecionarTodas(): void {
    if (this.todasSelecionadas) {
      this.aulasSelecionadas = [];
    } else {
      this.aulasSelecionadas = this.aulasFiltradas.map(a => a.id);
    }
  }

  get todasSelecionadas(): boolean {
    return this.aulasFiltradas.length > 0 && 
      this.aulasFiltradas.every(a => this.aulasSelecionadas.includes(a.id));
  }

  editarAula(id: number): void {
    this.router.navigate(['/admin/editar-aula', id]);
  }

  toggleStatus(aula: Aula): void {
    this.aulasService.toggleAulaAtiva(aula.id).subscribe({
      next: () => this.carregarDados(),
      error: (err) => console.error('Erro ao alterar status:', err)
    });
  }

  ativarSelecionadas(): void {
    for (const id of this.aulasSelecionadas) {
      const aula = this.aulas.find(a => a.id === id);
      if (aula && !aula.ativa) {
        this.aulasService.toggleAulaAtiva(id).subscribe();
      }
    }
    setTimeout(() => {
      this.carregarDados();
      this.aulasSelecionadas = [];
    }, 500);
  }

  desativarSelecionadas(): void {
    for (const id of this.aulasSelecionadas) {
      const aula = this.aulas.find(a => a.id === id);
      if (aula?.ativa) {
        this.aulasService.toggleAulaAtiva(id).subscribe();
      }
    }
    setTimeout(() => {
      this.carregarDados();
      this.aulasSelecionadas = [];
    }, 500);
  }

  confirmarExclusao(aula: Aula): void {
    this.aulaParaExcluir = aula;
    this.modoExclusao = 'unica';
    this.mostrarModal = true;
  }

  confirmarExclusaoMultipla(): void {
    this.modoExclusao = 'multipla';
    this.mostrarModal = true;
  }

  executarExclusao(): void {
    if (this.modoExclusao === 'multipla') {
      for (const id of this.aulasSelecionadas) {
        this.aulasService.removerAula(id).subscribe();
      }
      setTimeout(() => {
        this.carregarDados();
        this.aulasSelecionadas = [];
      }, 500);
    } else if (this.aulaParaExcluir) {
      this.aulasService.removerAula(this.aulaParaExcluir.id).subscribe({
        next: () => this.carregarDados()
      });
    }
    this.fecharModal();
  }

  fecharModal(): void {
    this.mostrarModal = false;
    this.aulaParaExcluir = null;
  }

  formatarData(data: Date): string {
    if (!data) return '-';
    return new Date(data).toLocaleDateString('pt-BR');
  }

  formatarModulo(programa: string | undefined): string {
    const modulos: {[key: string]: string} = {
      "30dias": "30 Dias",
      "21dias": "21 Dias",
      "5dias": "5 Dias",
      "treino_academia": "Academia",
      "treino_bimestral": "Bimestral",
      "treino_abdomen": "Abdômen",
      "cardapio": "Cardápio",
      "campanha": "Campanha",
      "mentoria": "Mentoria",
      "aula_vivo": "Aula Vivo"
    };
    if (!programa) return "-";
    return modulos[programa] || programa;
  }

  logout(): void {
    this.adminAuth.logout();
  }
}
