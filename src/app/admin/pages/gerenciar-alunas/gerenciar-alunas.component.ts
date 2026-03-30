import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AlunasService, Aluna } from '../../services/alunas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-gerenciar-alunas',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="admin-container">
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
      <div class="overlay" [class.active]="menuAberto" (click)="fecharMenu()"></div>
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
          <button class="btn-logout" (click)="logout()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Sair</span>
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
            <div class="stat-icon yellow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.pendentes }}</span>
              <span class="stat-label">Pendentes</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.assinantes }}</span>
              <span class="stat-label">Assinantes</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon red">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.inadimplentes }}</span>
              <span class="stat-label">Inadimplentes</span>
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
          <div class="filter-group">
            <select [(ngModel)]="filtroStatus" (ngModelChange)="filtrar()">
              <option value="">Todos os status</option>
              <option value="pendente">Pendente</option>
              <option value="ativa">Assinante</option>
              <option value="inadimplente">Inadimplente</option>
              <option value="bloqueada">Bloqueada</option>
            </select>
          </div>
        </div>
        <div class="alunas-table" *ngIf="alunasFiltradas.length > 0">
          <div class="table-header">
            <span>Aluna</span>
            <span>Status</span>
            <span>Plano</span>
            <span>Vencimento</span>
            <span>Ações</span>
          </div>
          <div class="table-row" *ngFor="let aluna of alunasFiltradas">
            <div class="aluna-info">
              <div class="aluna-avatar" [style.background]="getAvatarColor(aluna.nome)">
                {{ getInitials(aluna.nome) }}
              </div>
              <div class="aluna-dados">
                <span class="aluna-nome">{{ aluna.nome || 'Sem nome' }}</span>
                <span class="aluna-email">{{ aluna.email }}</span>
              </div>
            </div>
            <span class="status-badge" [ngClass]="aluna.status || 'pendente'">
              {{ getStatusLabel(aluna.status) }}
            </span>
            <span class="col-plano">{{ aluna.plano || '-' }}</span>
            <span class="col-vencimento" [class.vencido]="isVencido(aluna.assinatura_fim)">
              {{ aluna.assinatura_fim ? formatarData(aluna.assinatura_fim) : '-' }}
            </span>
            <div class="acoes">
              <button class="btn-entrar" (click)="entrarComoAluna(aluna)" title="Entrar como aluna">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                Entrar
              </button>
              <button *ngIf="aluna.status !== 'ativa'" class="btn-liberar" (click)="abrirModalLiberar(aluna)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                Liberar
              </button>
              <button *ngIf="aluna.status === 'ativa'" class="btn-bloquear" (click)="bloquearAcesso(aluna)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Bloquear
              </button>
              <button class="btn-icon danger" (click)="confirmarExclusao(aluna)" title="Excluir">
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
          <h3>Nenhuma aluna encontrada</h3>
          <p>Tente ajustar os filtros de busca.</p>
        </div>
      </main>
    </div>

    <!-- Modal Liberar -->
    <div class="modal-overlay" *ngIf="mostrarModalLiberar" (click)="fecharModalLiberar()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Liberar Acesso</h3>
        <p>Aluna: <strong>{{ alunaParaLiberar?.nome }}</strong></p>
        <div class="form-group">
          <label>Plano</label>
          <select [(ngModel)]="planoSelecionado" (ngModelChange)="onPlanoChange()">
            <option *ngFor="let p of planos" [value]="p.nome">
              {{ p.nome }} - R$ {{ p.preco_promocional || p.preco }} ({{ p.dias }} dias)
            </option>
          </select>
        </div>
        <div class="form-group">
          <label>Dias de acesso</label>
          <input type="number" [(ngModel)]="diasAcesso" min="1" max="365">
        </div>
        <p class="data-fim">Acesso até: <strong>{{ calcularDataFim() }}</strong></p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModalLiberar()">Cancelar</button>
          <button class="btn-success" (click)="executarLiberacao()">Liberar Acesso</button>
        </div>
      </div>
    </div>

    <!-- Modal Excluir -->
    <div class="modal-overlay" *ngIf="mostrarModal" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Excluir Aluna?</h3>
        <p>Tem certeza que deseja excluir <strong>{{ alunaParaExcluir?.nome }}</strong>?</p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="executarExclusao()">Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gerenciar-alunas.component.scss']
})
export class GerenciarAlunasComponent implements OnInit {
  alunas: any[] = [];
  alunasFiltradas: any[] = [];
  planos: any[] = [];
  termoBusca = '';
  filtroStatus = '';
  stats = { total: 0, pendentes: 0, assinantes: 0, inadimplentes: 0 };
  mostrarModal = false;
  mostrarModalLiberar = false;
  alunaParaExcluir: any = null;
  alunaParaLiberar: any = null;
  planoSelecionado = 'Mensal';
  diasAcesso = 30;
  adminNome = '';
  adminEmail = '';
  menuAberto = false;
  private apiUrl = 'https://gabisfit.com.br/api';

  constructor(
    private alunasService: AlunasService,
    private adminAuth: AdminAuthService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.carregarDados();
    this.carregarPlanos();
  }

  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu() {
    this.menuAberto = false;
  }

  carregarDados() {
    this.alunasService.getTodasAlunas().subscribe({
      next: (alunas) => {
        this.alunas = alunas;
        this.calcularStats();
        this.filtrar();
      },
      error: (err) => console.error(err)
    });
  }

  carregarPlanos() {
    this.http.get<any[]>(this.apiUrl + '/admin/planos').subscribe({
      next: (p) => {
        this.planos = p;
        if (p.length) {
          this.planoSelecionado = p[0].nome;
          this.diasAcesso = p[0].dias;
        }
      },
      error: (err) => console.error(err)
    });
  }

  calcularStats() {
    this.stats = {
      total: this.alunas.length,
      pendentes: this.alunas.filter(a => !a.status || a.status === 'pendente').length,
      assinantes: this.alunas.filter(a => a.status === 'ativa').length,
      inadimplentes: this.alunas.filter(a => a.status === 'inadimplente').length
    };
  }

  filtrar() {
    this.alunasFiltradas = this.alunas.filter(a => {
      const matchBusca = !this.termoBusca ||
        (a.nome && a.nome.toLowerCase().includes(this.termoBusca.toLowerCase())) ||
        (a.email && a.email.toLowerCase().includes(this.termoBusca.toLowerCase()));
      const status = a.status || 'pendente';
      const matchStatus = !this.filtroStatus || status === this.filtroStatus;
      return matchBusca && matchStatus;
    });
  }

  getStatusLabel(s: string): string {
    const labels: Record<string, string> = {
      'pendente': 'Pendente',
      'ativa': 'Assinante',
      'inadimplente': 'Inadimplente',
      'bloqueada': 'Bloqueada'
    };
    return labels[s || 'pendente'] || 'Pendente';
  }

  isVencido(d: any): boolean {
    return d && new Date(d) < new Date();
  }

  formatarData(d: any): string {
    if (!d) return '-';
    return new Date(d).toLocaleDateString('pt-BR');
  }

  getInitials(nome: string): string {
    if (!nome || nome.trim() === '') return '??';
    const partes = nome.trim().split(' ').filter(p => p.length > 0);
    if (partes.length >= 2) {
      return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
    }
    return nome.substring(0, 2).toUpperCase();
  }

  getAvatarColor(nome: string): string {
    if (!nome) return 'linear-gradient(135deg, #FF3CAC, #784BA0)';
    const cores = [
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
    return cores[Math.abs(hash) % cores.length];
  }

  entrarComoAluna(aluna: any) {
    if (!confirm(`Entrar na conta de ${aluna.nome}?\n\nIsso abrirá uma nova aba logado como esta aluna.`)) return;
    
    this.http.post<any>(this.apiUrl + '/admin/entrar-como-aluna', { alunaId: aluna.id }).subscribe({
      next: (res) => {
        if (res.success) {
          // Abre nova aba com os dados de login
          const novaAba = window.open('about:blank', '_blank');
          if (novaAba) {
            novaAba.document.write(`
              <html>
              <head><title>Entrando como ${aluna.nome}...</title></head>
              <body style="background:#0a0a0a;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
                <div style="text-align:center;">
                  <h2>Entrando como ${aluna.nome}...</h2>
                  <p>Aguarde...</p>
                </div>
                <script>
                  localStorage.setItem('ritbox_user_token', '${res.token}');
                  localStorage.setItem('ritbox_user_email', '${res.email}');
                  window.location.href = 'https://gabisfit.com.br/hub';
                </script>
              </body>
              </html>
            `);
          }
        } else {
          alert('Erro ao gerar acesso');
        }
      },
      error: () => alert('Erro ao conectar com o servidor')
    });
  }

  abrirModalLiberar(a: any) {
    this.alunaParaLiberar = a;
    this.mostrarModalLiberar = true;
  }

  fecharModalLiberar() {
    this.mostrarModalLiberar = false;
    this.alunaParaLiberar = null;
  }

  onPlanoChange() {
    const p = this.planos.find(x => x.nome === this.planoSelecionado);
    if (p) this.diasAcesso = p.dias;
  }

  calcularDataFim(): string {
    const d = new Date();
    d.setDate(d.getDate() + this.diasAcesso);
    return d.toLocaleDateString('pt-BR');
  }

  executarLiberacao() {
    if (!this.alunaParaLiberar) return;
    this.http.patch(this.apiUrl + '/alunas/' + this.alunaParaLiberar.id + '/liberar', {
      plano: this.planoSelecionado,
      dias: this.diasAcesso
    }).subscribe({
      next: () => {
        this.carregarDados();
        this.fecharModalLiberar();
        alert('Acesso liberado com sucesso!');
      },
      error: () => alert('Erro ao liberar acesso')
    });
  }

  bloquearAcesso(a: any) {
    if (!confirm('Tem certeza que deseja bloquear o acesso de ' + a.nome + '?')) return;
    this.http.patch(this.apiUrl + '/alunas/' + a.id + '/bloquear', {}).subscribe({
      next: () => {
        this.carregarDados();
        alert('Acesso bloqueado!');
      },
      error: () => alert('Erro ao bloquear')
    });
  }

  confirmarExclusao(a: any) {
    this.alunaParaExcluir = a;
    this.mostrarModal = true;
  }

  fecharModal() {
    this.mostrarModal = false;
    this.alunaParaExcluir = null;
  }

  executarExclusao() {
    if (!this.alunaParaExcluir) return;
    this.alunasService.removerAluna(this.alunaParaExcluir.id).subscribe({
      next: () => {
        this.carregarDados();
        this.fecharModal();
      },
      error: () => alert('Erro ao excluir')
    });
  }

  logout() {
    this.adminAuth.logout();
  }
}
