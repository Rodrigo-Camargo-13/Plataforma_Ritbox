import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AulasService } from '../../services/aulas.service';
import { Aula } from '../../models/aula.model';

@Component({
  selector: 'app-editar-aula',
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
            <a routerLink="/admin/dashboard" class="back-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="19" y1="12" x2="5" y2="12"/>
                <polyline points="12 19 5 12 12 5"/>
              </svg>
              Voltar
            </a>
            <h1>Editar Aula</h1>
            <p>Atualize as informações da aula</p>
          </div>
        </header>

        <!-- LOADING -->
        <div class="loading-container" *ngIf="carregando">
          <div class="spinner"></div>
          <p>Carregando aula...</p>
        </div>

        <!-- AULA NÃO ENCONTRADA -->
        <div class="not-found" *ngIf="!carregando && !aulaEncontrada">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <h3>Aula não encontrada</h3>
          <p>A aula que você está tentando editar não existe.</p>
          <a routerLink="/admin/dashboard" class="btn-primary">Voltar ao Dashboard</a>
        </div>

        <!-- LAYOUT DUAS COLUNAS -->
        <div class="form-layout" *ngIf="!carregando && aulaEncontrada">
          <!-- COLUNA ESQUERDA - FORMULÁRIO -->
          <div class="form-container">
            <form (ngSubmit)="salvarAula()" class="aula-form">
              
              <!-- URL DO YOUTUBE -->
              <div class="form-section">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                  </svg>
                  Link do YouTube
                </h3>
                
                <div class="form-group">
                  <label>Cole o link do vídeo do YouTube *</label>
                  <input 
                    type="url" 
                    [(ngModel)]="aula.youtubeUrl" 
                    name="youtubeUrl"
                    placeholder="https://www.youtube.com/watch?v=..."
                    (input)="processarUrl()"
                    required>
                  <span class="hint">Exemplo: https://www.youtube.com/watch?v=abc123</span>
                </div>
              </div>

              <!-- INFORMAÇÕES BÁSICAS -->
              <div class="form-section">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                  </svg>
                  Informações Básicas
                </h3>

                <div class="form-row">
                  <div class="form-group">
                    <label>Título da Aula *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="aula.titulo" 
                      name="titulo"
                      placeholder="Ex: Treino HIIT - Queima Total"
                      required>
                  </div>

                  <div class="form-group">
                    <label>Categoria</label>
                    <select [(ngModel)]="aula.categoria" name="categoria">
                      <option value="RitBox">RitBox</option>
                      <option value="Dance">Dance Fitness</option>
                      <option value="Cardio">Cardio</option>
                      <option value="Funcional">Funcional</option>
                      <option value="Yoga">Yoga</option>
                      <option value="Alongamento">Alongamento</option>
                      <option value="HIIT">HIIT</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label>Descrição *</label>
                  <textarea 
                    [(ngModel)]="aula.descricao" 
                    name="descricao"
                    placeholder="Descreva o que as alunas vão aprender/fazer nesta aula..."
                    rows="3"
                    required></textarea>
                </div>
              </div>

              <!-- DETALHES -->
              <div class="form-section">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                  Detalhes
                </h3>

                <div class="form-row three-cols">
                  <div class="form-group">
                    <label>Duração *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="aula.duracao" 
                      name="duracao"
                      placeholder="Ex: 30 min"
                      required>
                  </div>

                  <div class="form-group">
                    <label>Nível *</label>
                    <select [(ngModel)]="aula.nivel" name="nivel" required>
                      <option value="Iniciante">Iniciante</option>
                      <option value="Intermediario">Intermediário</option>
                      <option value="Avancado">Avançado</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label>Calorias Estimadas</label>
                    <input 
                      type="text" 
                      [(ngModel)]="aula.calorias" 
                      name="calorias"
                      placeholder="Ex: 300 kcal">
                  </div>
                </div>
              </div>

              <!-- DICAS -->
              <div class="form-section">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                  </svg>
                  Dicas para as Alunas (opcional)
                </h3>

                <div class="dicas-container">
                  <div class="dica-item" *ngFor="let dica of aula.dicas; let i = index; trackBy: trackByIndex">
                    <input 
                      type="text" 
                      [ngModel]="aula.dicas[i]"
                      (ngModelChange)="atualizarDica(i, $event)"
                      [name]="'dica' + i"
                      placeholder="Digite uma dica...">
                    <button type="button" class="btn-remove-dica" (click)="removerDica(i)">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                  <button type="button" class="btn-add-dica" (click)="adicionarDica()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="16"/>
                      <line x1="8" y1="12" x2="16" y2="12"/>
                    </svg>
                    Adicionar Dica
                  </button>
                </div>
              </div>

              <!-- STATUS -->
              <div class="form-section">
                <h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Status
                </h3>

                <div class="status-toggle">
                  <label class="toggle">
                    <input type="checkbox" [(ngModel)]="aula.ativa" name="ativa">
                    <span class="slider"></span>
                  </label>
                  <span class="status-label">
                    {{ aula.ativa ? 'Aula ativa - visível para as alunas' : 'Aula inativa - não visível para as alunas' }}
                  </span>
                </div>
              </div>

              <!-- MENSAGENS -->
              <div *ngIf="mensagem" class="mensagem" [class.sucesso]="sucesso" [class.erro]="!sucesso">
                {{ mensagem }}
              </div>

              <!-- BOTÕES -->
              <div class="form-actions">
                <button type="button" class="btn-danger" (click)="confirmarExclusao()">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    <line x1="10" y1="11" x2="10" y2="17"/>
                    <line x1="14" y1="11" x2="14" y2="17"/>
                  </svg>
                  Excluir
                </button>
                <div class="actions-right">
                  <button type="button" class="btn-secondary" routerLink="/admin/dashboard">
                    Cancelar
                  </button>
                  <button type="submit" class="btn-primary" [disabled]="loading">
                    <svg *ngIf="!loading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                      <polyline points="17 21 17 13 7 13 7 21"/>
                      <polyline points="7 3 7 8 15 8"/>
                    </svg>
                    {{ loading ? 'Salvando...' : 'Salvar Alterações' }}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <!-- COLUNA DIREITA - PREVIEW E INFO -->
          <aside class="sidebar-right">
            <!-- PREVIEW DO VÍDEO -->
            <div class="preview-section">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="23 7 16 12 23 17 23 7"/>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
                Preview da Aula
              </h3>
              
              <div class="video-preview" *ngIf="previewThumbnail">
                <img [src]="previewThumbnail" alt="Preview">
                <div class="preview-info">
                  <span class="preview-title">{{ aula.titulo || 'Título da Aula' }}</span>
                  <span class="preview-nivel" [ngClass]="getNivelClass()">{{ aula.nivel }}</span>
                </div>
              </div>

              <div class="preview-placeholder" *ngIf="!previewThumbnail">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
                  <line x1="7" y1="2" x2="7" y2="22"/>
                  <line x1="17" y1="2" x2="17" y2="22"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                </svg>
                <p>Cole o link do YouTube para ver o preview</p>
              </div>
            </div>

            <!-- INFORMAÇÕES DA AULA -->
            <div class="info-section">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                Informações
              </h3>
              <ul>
                <li>
                  <span class="info-label">ID:</span>
                  <span class="info-value">{{ aulaId }}</span>
                </li>
                <li>
                  <span class="info-label">Criada em:</span>
                  <span class="info-value">{{ formatarData(aula.criadoEm) }}</span>
                </li>
                <li>
                  <span class="info-label">Atualizada em:</span>
                  <span class="info-value">{{ formatarData(aula.atualizadoEm) }}</span>
                </li>
                <li>
                  <span class="info-label">Status:</span>
                  <span class="info-value" [class.ativa]="aula.ativa" [class.inativa]="!aula.ativa">
                    {{ aula.ativa ? 'Ativa' : 'Inativa' }}
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>

    <!-- MODAL DE CONFIRMAÇÃO -->
    <div class="modal-overlay" *ngIf="mostrarModalExclusao" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <h3>Excluir Aula?</h3>
        <p>Tem certeza que deseja excluir "<strong>{{ aula.titulo }}</strong>"?</p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="excluirAula()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./editar-aula.component.scss']
})
export class EditarAulaComponent implements OnInit {
  aulaId = '';
  aulaEncontrada = false;
  carregando = true;
  
  aula: Aula = {
    id: '',
    titulo: '',
    descricao: '',
    youtubeUrl: '',
    youtubeId: '',
    thumbnail: '',
    duracao: '',
    nivel: 'Iniciante',
    calorias: '',
    categoria: 'RitBox',
    dicas: [],
    ativa: true,
    criadoEm: new Date(),
    atualizadoEm: new Date()
  };

  previewThumbnail = '';
  mensagem = '';
  sucesso = false;
  loading = false;
  mostrarModalExclusao = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly adminAuth: AdminAuthService,
    private readonly aulasService: AulasService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.aulaId = params['id'];
      this.carregarAula();
    });
  }

  carregarAula(): void {
    this.carregando = true;
    
    setTimeout(() => {
      const aulaExistente = this.aulasService.getAulaPorId(this.aulaId);
      
      if (aulaExistente) {
        this.aula = { ...aulaExistente };
        this.previewThumbnail = aulaExistente.thumbnail;
        this.aulaEncontrada = true;
        
        if (!this.aula.dicas || this.aula.dicas.length === 0) {
          this.aula.dicas = [''];
        }
      } else {
        this.aulaEncontrada = false;
      }
      
      this.carregando = false;
    }, 500);
  }

  formatarData(data: Date): string {
    if (!data) return '-';
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  getNivelClass(): string {
    return this.aula.nivel ? this.aula.nivel.toLowerCase() : 'iniciante';
  }

  trackByIndex(index: number): number {
    return index;
  }

  processarUrl(): void {
    if (this.aula.youtubeUrl) {
      const youtubeId = this.aulasService.extrairYoutubeId(this.aula.youtubeUrl);
      if (youtubeId) {
        this.aula.youtubeId = youtubeId;
        this.aula.thumbnail = this.aulasService.gerarThumbnail(youtubeId);
        this.previewThumbnail = this.aula.thumbnail;
      } else {
        this.previewThumbnail = '';
      }
    }
  }

  adicionarDica(): void {
    this.aula.dicas.push('');
  }

  atualizarDica(index: number, valor: string): void {
    this.aula.dicas[index] = valor;
  }

  removerDica(index: number): void {
    this.aula.dicas.splice(index, 1);
  }

  salvarAula(): void {
    if (!this.aula.youtubeUrl || !this.aula.youtubeId) {
      this.mensagem = 'Por favor, insira um link válido do YouTube.';
      this.sucesso = false;
      return;
    }

    if (!this.aula.titulo || !this.aula.descricao || !this.aula.duracao) {
      this.mensagem = 'Por favor, preencha todos os campos obrigatórios.';
      this.sucesso = false;
      return;
    }

    this.loading = true;
    this.mensagem = '';

    this.aula.dicas = this.aula.dicas.filter((d: string) => d.trim() !== '');

    setTimeout(() => {
      const resultado = this.aulasService.atualizarAula(this.aulaId, this.aula);
      
      if (resultado) {
        this.mensagem = 'Aula atualizada com sucesso!';
        this.sucesso = true;
        
        setTimeout(() => {
          this.router.navigate(['/admin/dashboard']);
        }, 1500);
      } else {
        this.mensagem = 'Erro ao atualizar aula. Tente novamente.';
        this.sucesso = false;
      }
      
      this.loading = false;
    }, 800);
  }

  confirmarExclusao(): void {
    this.mostrarModalExclusao = true;
  }

  fecharModal(): void {
    this.mostrarModalExclusao = false;
  }

  excluirAula(): void {
    this.aulasService.removerAula(this.aulaId);
    this.fecharModal();
    this.router.navigate(['/admin/dashboard']);
  }

  logout(): void {
    this.adminAuth.logout();
  }
}