import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Produto {
  id: number;
  slug: string;
  nome: string;
  imagem: string | null;
  icone: string;
  cor: string;
  ordem: number;
  ativo: number;
}

interface Aula {
  id: number;
  titulo: string;
  thumbnail: string | null;
  programa: string;
  semana: number | null;
  dia_semana: string | null;
}

@Component({
  selector: 'app-capas',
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
          <a routerLink="/admin/dashboard" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/aulas" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            <span>Gerenciar Aulas</span>
          </a>
          <a routerLink="/admin/alunas" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            <span>Gerenciar Alunas</span>
          </a>
          <a routerLink="/admin/planos" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <span>Gerenciar Planos</span>
          </a>
          <a routerLink="/admin/nova-aula" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span>Nova Aula</span>
          </a>
          <a routerLink="/admin/capas" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
            </svg>
            <span>Capas dos Produtos</span>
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
            <h1>🖼️ Gerenciar Capas</h1>
            <p>Gerencie as imagens de capa dos produtos e vídeos</p>
          </div>
        </header>

        <div class="mensagem" *ngIf="mensagem" [class.sucesso]="tipoMensagem === 'sucesso'" [class.erro]="tipoMensagem === 'erro'">
          {{ mensagem }}
        </div>

        <!-- TABS -->
        <div class="tabs">
          <button class="tab" [class.active]="abaAtiva === 'produtos'" (click)="abaAtiva = 'produtos'">📦 Produtos do Hub</button>
          <button class="tab" [class.active]="abaAtiva === 'aulas'" (click)="abaAtiva = 'aulas'; carregarAulas()">🎬 Vídeos / Aulas</button>
        </div>

        <!-- ABA PRODUTOS -->
        <div class="loading" *ngIf="loading">
          <div class="spinner"></div>
          <p>Carregando...</p>
        </div>

        <div class="produtos-grid" *ngIf="!loading && abaAtiva === 'produtos'">
          <div *ngFor="let produto of produtos" class="produto-card">
            <div class="produto-preview">
              <img *ngIf="produto.imagem" [src]="getImageUrl(produto.imagem)" [alt]="produto.nome">
              <div class="sem-imagem" *ngIf="!produto.imagem">
                <span class="icone">{{ produto.icone }}</span>
                <span class="texto">Sem capa</span>
              </div>
              <div class="upload-overlay" *ngIf="uploading === produto.id">
                <div class="spinner-small"></div>
                <span>Enviando...</span>
              </div>
            </div>
            <div class="produto-info">
              <h3>{{ produto.nome }}</h3>
              <span class="slug">{{ produto.slug }}</span>
            </div>
            <div class="produto-actions">
              <button class="btn-upload" (click)="selecionarArquivoProduto(produto)" [disabled]="uploading !== null">
                📤 {{ produto.imagem ? 'Trocar' : 'Enviar' }}
              </button>
              <button class="btn-remover" *ngIf="produto.imagem" (click)="removerCapaProduto(produto)" [disabled]="uploading !== null">
                🗑️
              </button>
            </div>
          </div>
        </div>

        <!-- ABA AULAS -->
        <div *ngIf="!loading && abaAtiva === 'aulas'">
          <!-- Filtro por programa -->
          <div class="filtro-programa">
            <label>Filtrar por programa:</label>
            <select [(ngModel)]="filtroPrograma" (change)="filtrarAulas()">
              <option value="">Todos</option>
              <option value="30dias">Treino 30 Dias</option>
              <option value="21dias">Treino 21 Dias</option>
              <option value="5dias">Treino 5 Dias</option>
              <option value="abdomen">Treino Abdômen</option>
              <option value="treino_academia">Treinos Academia</option>
              <option value="cardapio">Cardápio Fit</option>
              <option value="aula_vivo">Aulas ao Vivo</option>
              <option value="campanha">Campanha</option>
            </select>
          </div>

          <div class="aulas-grid">
            <div *ngFor="let aula of aulasFiltradas" class="aula-card">
              <div class="aula-preview">
                <img *ngIf="aula.thumbnail" [src]="getImageUrl(aula.thumbnail)" [alt]="aula.titulo">
                <div class="sem-imagem" *ngIf="!aula.thumbnail">
                  <span class="icone">🎬</span>
                  <span class="texto">Sem capa</span>
                </div>
                <div class="upload-overlay" *ngIf="uploadingAula === aula.id">
                  <div class="spinner-small"></div>
                  <span>Enviando...</span>
                </div>
              </div>
              <div class="aula-info">
                <h3>{{ aula.titulo }}</h3>
                <div class="aula-meta">
                  <span class="programa-badge">{{ getNomePrograma(aula.programa) }}</span>
                  <span *ngIf="aula.semana">Sem {{ aula.semana }}</span>
                  <span *ngIf="aula.dia_semana">{{ getDiaSemana(aula.dia_semana) }}</span>
                </div>
              </div>
              <div class="aula-actions">
                <button class="btn-upload" (click)="selecionarArquivoAula(aula)" [disabled]="uploadingAula !== null">
                  📤 {{ aula.thumbnail ? 'Trocar' : 'Enviar' }}
                </button>
                <button class="btn-remover" *ngIf="aula.thumbnail" (click)="removerCapaAula(aula)" [disabled]="uploadingAula !== null">
                  🗑️
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnInit {
  produtos: Produto[] = [];
  aulas: Aula[] = [];
  aulasFiltradas: Aula[] = [];
  loading = true;
  uploading: number | null = null;
  uploadingAula: number | null = null;
  mensagem = '';
  tipoMensagem = '';
  menuAberto = false;
  abaAtiva = 'produtos';
  filtroPrograma = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  toggleMenu(): void { this.menuAberto = !this.menuAberto; }
  fecharMenu(): void { this.menuAberto = false; }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('admin_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarProdutos(): void {
    this.http.get<Produto[]>('/api/admin/produtos', { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.produtos = data; this.loading = false; },
      error: () => { this.loading = false; this.mostrarMensagem('Erro ao carregar produtos', 'erro'); }
    });
  }

  carregarAulas(): void {
    if (this.aulas.length > 0) return;
    this.loading = true;
    this.http.get<Aula[]>('/api/admin/aulas', { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.aulas = data; this.aulasFiltradas = data; this.loading = false; },
      error: () => { this.loading = false; this.mostrarMensagem('Erro ao carregar aulas', 'erro'); }
    });
  }

  filtrarAulas(): void {
    if (!this.filtroPrograma) {
      this.aulasFiltradas = this.aulas;
    } else {
      this.aulasFiltradas = this.aulas.filter(a => a.programa === this.filtroPrograma);
    }
  }

  selecionarArquivoProduto(produto: Produto): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) this.uploadCapaProduto(produto, file);
    };
    input.click();
  }

  uploadCapaProduto(produto: Produto, file: File): void {
    this.uploading = produto.id;
    const formData = new FormData();
    formData.append('capa', file);
    this.http.put<any>('/api/admin/produtos/' + produto.id + '/capa', formData, { headers: this.getHeaders() }).subscribe({
      next: (res) => { produto.imagem = res.imagem; this.uploading = null; this.mostrarMensagem('Capa atualizada!', 'sucesso'); },
      error: () => { this.uploading = null; this.mostrarMensagem('Erro ao enviar capa', 'erro'); }
    });
  }

  removerCapaProduto(produto: Produto): void {
    if (!confirm('Remover capa de "' + produto.nome + '"?')) return;
    this.http.delete<any>('/api/admin/produtos/' + produto.id + '/capa', { headers: this.getHeaders() }).subscribe({
      next: () => { produto.imagem = null; this.mostrarMensagem('Capa removida!', 'sucesso'); },
      error: () => { this.mostrarMensagem('Erro ao remover capa', 'erro'); }
    });
  }

  selecionarArquivoAula(aula: Aula): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) this.uploadCapaAula(aula, file);
    };
    input.click();
  }

  uploadCapaAula(aula: Aula, file: File): void {
    this.uploadingAula = aula.id;
    const formData = new FormData();
    formData.append('capa', file);
    this.http.put<any>('/api/admin/aulas/' + aula.id + '/capa', formData, { headers: this.getHeaders() }).subscribe({
      next: (res) => { aula.thumbnail = res.thumbnail; this.uploadingAula = null; this.mostrarMensagem('Capa atualizada!', 'sucesso'); },
      error: () => { this.uploadingAula = null; this.mostrarMensagem('Erro ao enviar capa', 'erro'); }
    });
  }

  removerCapaAula(aula: Aula): void {
    if (!confirm('Remover capa de "' + aula.titulo + '"?')) return;
    this.http.delete<any>('/api/admin/aulas/' + aula.id + '/capa', { headers: this.getHeaders() }).subscribe({
      next: () => { aula.thumbnail = null; this.mostrarMensagem('Capa removida!', 'sucesso'); },
      error: () => { this.mostrarMensagem('Erro ao remover capa', 'erro'); }
    });
  }

  getImageUrl(imagem: string | null): string {
    if (!imagem) return '';
    if (imagem.startsWith('http')) return imagem;
    if (imagem.startsWith('assets/')) return imagem;
    if (imagem.startsWith('/')) return imagem;
    return 'assets/' + imagem;
  }

  getNomePrograma(programa: string): string {
    const nomes: {[key: string]: string} = {
      '30dias': '30 Dias', '21dias': '21 Dias', '5dias': '5 Dias',
      'abdomen': 'Abdômen', 'treino_academia': 'Academia',
      'cardapio': 'Cardápio', 'aula_vivo': 'Ao Vivo', 'campanha': 'Campanha'
    };
    return nomes[programa] || programa;
  }

  getDiaSemana(dia: string): string {
    const dias: {[key: string]: string} = {
      'seg': 'Segunda', 'ter': 'Terça', 'qua': 'Quarta',
      'qui': 'Quinta', 'sex': 'Sexta', 'sab': 'Sábado', 'dom': 'Domingo'
    };
    return dias[dia] || dia;
  }

  mostrarMensagem(msg: string, tipo: string): void {
    this.mensagem = msg;
    this.tipoMensagem = tipo;
    setTimeout(() => this.mensagem = '', 3000);
  }

  logout(): void {
    localStorage.removeItem('admin_token');
    this.router.navigate(['/admin/login']);
  }
}
