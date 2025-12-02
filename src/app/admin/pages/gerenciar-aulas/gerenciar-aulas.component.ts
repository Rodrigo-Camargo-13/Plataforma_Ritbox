import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AulasService } from '../../services/aulas.service';
import { Aula } from '../../models/aula.model';

@Component({
  selector: 'app-gerenciar-aulas',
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
          <a routerLink="/admin/aulas" routerLinkActive="active" class="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            Gerenciar Aulas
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
            <h1>Gerenciar Aulas</h1>
            <p>{{ totalAulas }} aulas cadastradas</p>
          </div>
          <a routerLink="/admin/nova-aula" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Nova Aula
          </a>
        </header>

        <!-- FILTROS E BUSCA -->
        <div class="filters-bar">
          <div class="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              [(ngModel)]="termoBusca" 
              (input)="filtrarAulas()"
              placeholder="Buscar aula...">
          </div>

          <div class="filter-group">
            <select [(ngModel)]="filtroNivel" (change)="filtrarAulas()">
              <option value="">Todos os Níveis</option>
              <option value="Iniciante">Iniciante</option>
              <option value="Intermediario">Intermediário</option>
              <option value="Avancado">Avançado</option>
            </select>

            <select [(ngModel)]="filtroStatus" (change)="filtrarAulas()">
              <option value="">Todos os Status</option>
              <option value="ativa">Ativas</option>
              <option value="inativa">Inativas</option>
            </select>

            <select [(ngModel)]="filtroCategoria" (change)="filtrarAulas()">
              <option value="">Todas as Categorias</option>
              <option value="RitBox">RitBox</option>
              <option value="Dance">Dance Fitness</option>
              <option value="Cardio">Cardio</option>
              <option value="Funcional">Funcional</option>
              <option value="Yoga">Yoga</option>
              <option value="Alongamento">Alongamento</option>
              <option value="HIIT">HIIT</option>
            </select>
          </div>

          <button class="btn-clear" *ngIf="temFiltrosAtivos" (click)="limparFiltros()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Limpar Filtros
          </button>
        </div>

        <!-- AÇÕES EM MASSA -->
        <div class="bulk-actions" *ngIf="aulasSelecionadas.length > 0">
          <span class="selected-count">{{ aulasSelecionadas.length }} selecionada(s)</span>
          <div class="bulk-buttons">
            <button class="btn-bulk" (click)="ativarSelecionadas()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Ativar
            </button>
            <button class="btn-bulk" (click)="desativarSelecionadas()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
              </svg>
              Desativar
            </button>
            <button class="btn-bulk danger" (click)="confirmarExclusaoMassa()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
              Excluir
            </button>
          </div>
        </div>

        <!-- TABELA DE AULAS -->
        <div class="aulas-table" *ngIf="aulasFiltradas.length > 0">
          <div class="table-header">
            <label class="checkbox-cell">
              <input 
                type="checkbox" 
                [checked]="todasSelecionadas" 
                (change)="toggleTodasAulas($event)">
              <span class="checkmark"></span>
            </label>
            <span class="col-aula">Aula</span>
            <span class="col-categoria">Categoria</span>
            <span class="col-nivel">Nível</span>
            <span class="col-status">Status</span>
            <span class="col-data">Data</span>
            <span class="col-acoes">Ações</span>
          </div>

          <div class="table-row" *ngFor="let aula of aulasFiltradas">
            <label class="checkbox-cell">
              <input 
                type="checkbox" 
                [checked]="isAulaSelecionada(aula.id)"
                (change)="toggleAulaSelecionada(aula.id)">
              <span class="checkmark"></span>
            </label>
            
            <div class="col-aula aula-info">
              <img [src]="aula.thumbnail" [alt]="aula.titulo" (error)="onImageError($event)">
              <div>
                <span class="aula-titulo">{{ aula.titulo }}</span>
                <span class="aula-duracao">{{ aula.duracao }}</span>
              </div>
            </div>
            
            <span class="col-categoria categoria-badge">{{ aula.categoria }}</span>
            
            <span class="col-nivel nivel-badge" [class]="aula.nivel.toLowerCase()">
              {{ aula.nivel }}
            </span>
            
            <span class="col-status">
              <span class="status-badge" [class.ativa]="aula.ativa" [class.inativa]="!aula.ativa">
                {{ aula.ativa ? 'Ativa' : 'Inativa' }}
              </span>
            </span>
            
            <span class="col-data data">{{ formatarData(aula.criadoEm) }}</span>
            
            <div class="col-acoes acoes">
              <button class="btn-icon" (click)="editarAula(aula.id)" title="Editar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn-icon" (click)="toggleStatus(aula)" [title]="aula.ativa ? 'Desativar' : 'Ativar'">
                <svg *ngIf="aula.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg *ngIf="!aula.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
              <button class="btn-icon danger" (click)="confirmarExclusao(aula)" title="Excluir">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- EMPTY STATE -->
        <div class="empty-state" *ngIf="aulasFiltradas.length === 0 && !temFiltrosAtivos">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="23 7 16 12 23 17 23 7"/>
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          <h3>Nenhuma aula cadastrada</h3>
          <p>Comece adicionando sua primeira aula!</p>
          <a routerLink="/admin/nova-aula" class="btn-primary">Adicionar Aula</a>
        </div>

        <!-- NO RESULTS -->
        <div class="empty-state" *ngIf="aulasFiltradas.length === 0 && temFiltrosAtivos">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <h3>Nenhum resultado encontrado</h3>
          <p>Tente ajustar os filtros de busca</p>
          <button class="btn-secondary" (click)="limparFiltros()">Limpar Filtros</button>
        </div>
      </main>
    </div>

    <!-- MODAL DE EXCLUSÃO -->
    <div class="modal-overlay" *ngIf="mostrarModalExclusao" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <h3>{{ modalTitulo }}</h3>
        <p [innerHTML]="modalMensagem"></p>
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
  adminNome = '';
  adminEmail = '';
  
  aulas: Aula[] = [];
  aulasFiltradas: Aula[] = [];
  aulasSelecionadas: string[] = [];
  
  termoBusca = '';
  filtroNivel = '';
  filtroStatus = '';
  filtroCategoria = '';
  
  mostrarModalExclusao = false;
  modalTitulo = '';
  modalMensagem = '';
  aulaParaExcluir: Aula | null = null;
  excluirEmMassa = false;

  constructor(
    private readonly adminAuth: AdminAuthService,
    private readonly aulasService: AulasService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.carregarAulas();
  }

  carregarAulas(): void {
    this.aulas = this.aulasService.getTodasAulas();
    this.filtrarAulas();
  }

  get totalAulas(): number {
    return this.aulas.length;
  }

  get temFiltrosAtivos(): boolean {
    return this.termoBusca !== '' || this.filtroNivel !== '' || this.filtroStatus !== '' || this.filtroCategoria !== '';
  }

  get todasSelecionadas(): boolean {
    return this.aulasFiltradas.length > 0 && this.aulasSelecionadas.length === this.aulasFiltradas.length;
  }

  formatarData(data: Date): string {
    if (!data) return '-';
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR');
  }

  filtrarAulas(): void {
    this.aulasFiltradas = this.aulas.filter(aula => {
      const matchBusca = this.termoBusca === '' || 
        aula.titulo.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        aula.descricao.toLowerCase().includes(this.termoBusca.toLowerCase());
      
      const matchNivel = this.filtroNivel === '' || aula.nivel === this.filtroNivel;
      
      const matchStatus = this.filtroStatus === '' || 
        (this.filtroStatus === 'ativa' && aula.ativa) ||
        (this.filtroStatus === 'inativa' && !aula.ativa);
      
      const matchCategoria = this.filtroCategoria === '' || aula.categoria === this.filtroCategoria;
      
      return matchBusca && matchNivel && matchStatus && matchCategoria;
    });

    // Limpa seleção quando filtrar
    this.aulasSelecionadas = this.aulasSelecionadas.filter(id => 
      this.aulasFiltradas.some(a => a.id === id)
    );
  }

  limparFiltros(): void {
    this.termoBusca = '';
    this.filtroNivel = '';
    this.filtroStatus = '';
    this.filtroCategoria = '';
    this.filtrarAulas();
  }

  isAulaSelecionada(id: string): boolean {
    return this.aulasSelecionadas.includes(id);
  }

  toggleAulaSelecionada(id: string): void {
    const index = this.aulasSelecionadas.indexOf(id);
    if (index > -1) {
      this.aulasSelecionadas.splice(index, 1);
    } else {
      this.aulasSelecionadas.push(id);
    }
  }

  toggleTodasAulas(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.aulasSelecionadas = this.aulasFiltradas.map(a => a.id);
    } else {
      this.aulasSelecionadas = [];
    }
  }

  editarAula(id: string): void {
    this.router.navigate(['/admin/editar-aula', id]);
  }

  toggleStatus(aula: Aula): void {
    this.aulasService.toggleAulaAtiva(aula.id);
    this.carregarAulas();
  }

  ativarSelecionadas(): void {
    this.aulasSelecionadas.forEach(id => {
      const aula = this.aulas.find(a => a.id === id);
      if (aula && !aula.ativa) {
        this.aulasService.toggleAulaAtiva(id);
      }
    });
    this.aulasSelecionadas = [];
    this.carregarAulas();
  }

  desativarSelecionadas(): void {
    this.aulasSelecionadas.forEach(id => {
      const aula = this.aulas.find(a => a.id === id);
      if (aula && aula.ativa) {
        this.aulasService.toggleAulaAtiva(id);
      }
    });
    this.aulasSelecionadas = [];
    this.carregarAulas();
  }

  confirmarExclusao(aula: Aula): void {
    this.aulaParaExcluir = aula;
    this.excluirEmMassa = false;
    this.modalTitulo = 'Excluir Aula?';
    this.modalMensagem = `Tem certeza que deseja excluir "<strong>${aula.titulo}</strong>"?`;
    this.mostrarModalExclusao = true;
  }

  confirmarExclusaoMassa(): void {
    this.excluirEmMassa = true;
    this.modalTitulo = 'Excluir Aulas?';
    this.modalMensagem = `Tem certeza que deseja excluir <strong>${this.aulasSelecionadas.length} aula(s)</strong>?`;
    this.mostrarModalExclusao = true;
  }

  fecharModal(): void {
    this.mostrarModalExclusao = false;
    this.aulaParaExcluir = null;
  }

  executarExclusao(): void {
    if (this.excluirEmMassa) {
      this.aulasSelecionadas.forEach(id => {
        this.aulasService.removerAula(id);
      });
      this.aulasSelecionadas = [];
    } else if (this.aulaParaExcluir) {
      this.aulasService.removerAula(this.aulaParaExcluir.id);
    }
    
    this.fecharModal();
    this.carregarAulas();
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/placeholder-video.png';
  }

  logout(): void {
    this.adminAuth.logout();
  }
}