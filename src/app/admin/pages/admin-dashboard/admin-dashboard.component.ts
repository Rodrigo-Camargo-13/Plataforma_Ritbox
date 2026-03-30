import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AulasService, Aula } from '../../services/aulas.service';
import { AlunasService } from '../../services/alunas.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
          <a routerLink="/admin/planos" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <span>Gerenciar Planos</span>
          </a>
          <a routerLink="/admin/nova-aula" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span>Nova Aula</span> </a>
          <a routerLink="/admin/capas" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
            </svg>
            <span>Capas dos Produtos</span> </a>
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
            <h1>Dashboard</h1>
            <p>Bem-vinda de volta, {{ adminNome }}!</p>
          </div>
          <a routerLink="/admin/nova-aula" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Nova Aula
          </a>
        </header>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ totalAulas }}</span>
              <span class="stat-label">Total de Aulas</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon pink">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ aulasAtivasCount }}</span>
              <span class="stat-label">Aulas Ativas</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ aulasInativasCount }}</span>
              <span class="stat-label">Aulas Inativas</span>
            </div>
          </div>
          <div class="stat-card clickable" routerLink="/admin/alunas">
            <div class="stat-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ alunasAtivas }}</span>
              <span class="stat-label">Alunas Ativas</span>
            </div>
          </div>
        </div>

        <section class="recent-section">
          <div class="section-header">
            <h2>Últimas Aulas Adicionadas</h2>
            <a routerLink="/admin/aulas" class="view-all">Ver todas →</a>
          </div>
          <div class="aulas-table" *ngIf="ultimasAulas.length > 0">
            <div class="table-header">
              <span>Aula</span><span>Nível</span><span>Status</span><span>Data</span><span>Ações</span>
            </div>
            <div class="table-row" *ngFor="let aula of ultimasAulas">
              <div class="aula-info">
                <img [src]="aula.thumbnail" [alt]="aula.titulo">
                <div>
                  <span class="aula-titulo">{{ aula.titulo }}</span>
                  <span class="aula-duracao">{{ aula.duracao }}</span>
                </div>
              </div>
              <span class="nivel-badge" [class]="aula.nivel.toLowerCase()">{{ aula.nivel }}</span>
              <span class="status-badge" [class.ativa]="aula.ativa" [class.inativa]="!aula.ativa">
                {{ aula.ativa ? 'Ativa' : 'Inativa' }}
              </span>
              <span class="data">{{ formatarData(aula.criado_em) }}</span>
              <div class="acoes">
                <button class="btn-icon" (click)="editarAula(aula.id)" title="Editar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                <button class="btn-icon" (click)="toggleStatus(aula)" [title]="aula.ativa ? 'Desativar' : 'Ativar'">
                  <svg *ngIf="aula.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg *ngIf="!aula.ativa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div class="empty-state" *ngIf="ultimasAulas.length === 0">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            <h3>Nenhuma aula cadastrada</h3>
            <p>Comece adicionando sua primeira aula!</p>
            <a routerLink="/admin/nova-aula" class="btn-primary">Adicionar Aula</a>
          </div>
        </section>
      </main>
    </div>
  `,
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  adminNome = '';
  adminEmail = '';
  aulas: Aula[] = [];
  alunasAtivas = 0;
  menuAberto = false;

  constructor(
    private readonly adminAuth: AdminAuthService,
    private readonly aulasService: AulasService,
    private readonly alunasService: AlunasService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.carregarDados();
  }

  carregarDados(): void {
    this.aulasService.getTodasAulas().subscribe({
      next: (aulas) => this.aulas = aulas,
      error: (err) => console.error('Erro ao carregar aulas:', err)
    });
    this.alunasService.getTodasAlunas().subscribe({
      next: (alunas) => this.alunasAtivas = alunas.filter(a => a.ativa).length,
      error: (err) => console.error('Erro ao carregar alunas:', err)
    });
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  get totalAulas(): number { return this.aulas.length; }
  get aulasAtivasCount(): number { return this.aulas.filter(a => a.ativa).length; }
  get aulasInativasCount(): number { return this.aulas.filter(a => !a.ativa).length; }

  get ultimasAulas(): Aula[] {
    return [...this.aulas]
      .sort((a, b) => new Date(b.criado_em).getTime() - new Date(a.criado_em).getTime())
      .slice(0, 5);
  }

  formatarData(data: Date): string {
    if (!data) return '-';
    return new Date(data).toLocaleDateString('pt-BR');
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

  logout(): void { this.adminAuth.logout(); }
}
