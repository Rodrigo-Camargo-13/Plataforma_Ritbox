import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AulasService } from '../../services/aulas.service';
import { Aula } from '../../models/aula.model';

@Component({
  selector: 'app-nova-aula',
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
          <a routerLink="/admin/nova-aula" routerLinkActive="active" class="nav-item">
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
            <h1>Nova Aula</h1>
            <p>Adicione uma nova aula para suas alunas</p>
          </div>
        </header>

        <!-- LAYOUT DUAS COLUNAS -->
        <div class="form-layout">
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
                <button type="button" class="btn-secondary" routerLink="/admin/dashboard">
                  Cancelar
                </button>
                <button type="submit" class="btn-primary" [disabled]="loading">
                  <svg *ngIf="!loading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                    <polyline points="17 21 17 13 7 13 7 21"/>
                    <polyline points="7 3 7 8 15 8"/>
                  </svg>
                  {{ loading ? 'Salvando...' : 'Salvar Aula' }}
                </button>
              </div>
            </form>
          </div>

          <!-- COLUNA DIREITA - PREVIEW E DICAS -->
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
                  <line x1="2" y1="7" x2="7" y2="7"/>
                  <line x1="2" y1="17" x2="7" y2="17"/>
                  <line x1="17" y1="17" x2="22" y2="17"/>
                  <line x1="17" y1="7" x2="22" y2="7"/>
                </svg>
                <p>Cole o link do YouTube para ver o preview</p>
              </div>
            </div>

            <!-- DICAS DE PREENCHIMENTO -->
            <div class="tips-section">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                Dicas de Preenchimento
              </h3>
              <ul>
                <li>
                  <span class="tip-icon">✓</span>
                  Use títulos claros e descritivos
                </li>
                <li>
                  <span class="tip-icon">✓</span>
                  Informe a duração real do vídeo
                </li>
                <li>
                  <span class="tip-icon">✓</span>
                  Escolha o nível adequado para o treino
                </li>
                <li>
                  <span class="tip-icon">✓</span>
                  Adicione dicas úteis para suas alunas
                </li>
                <li>
                  <span class="tip-icon">✓</span>
                  Vídeos "Não listados" no YouTube funcionam
                </li>
                <li>
                  <span class="tip-icon" style="color: #FF6347;">✗</span>
                  Vídeos "Privados" NÃO funcionam
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  `,
  styleUrls: ['./nova-aula.component.scss']
})
export class NovaAulaComponent {
  aula = {
    titulo: '',
    descricao: '',
    youtubeUrl: '',
    youtubeId: '',
    thumbnail: '',
    duracao: '',
    nivel: 'Iniciante' as 'Iniciante' | 'Intermediario' | 'Avancado',
    calorias: '',
    categoria: 'RitBox',
    dicas: [''] as string[],
    ativa: true
  };

  previewThumbnail = '';
  mensagem = '';
  sucesso = false;
  loading = false;

  constructor(
    private readonly adminAuth: AdminAuthService,
    private readonly aulasService: AulasService,
    private readonly router: Router
  ) {}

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

    this.aula.dicas = this.aula.dicas.filter(d => d.trim() !== '');

    setTimeout(() => {
      try {
        this.aulasService.adicionarAula(this.aula as Omit<Aula, 'id' | 'criadoEm' | 'atualizadoEm'>);
        this.mensagem = 'Aula adicionada com sucesso!';
        this.sucesso = true;
        
        setTimeout(() => {
          this.router.navigate(['/admin/dashboard']);
        }, 1500);
      } catch (error) {
        this.mensagem = 'Erro ao salvar aula. Tente novamente.';
        this.sucesso = false;
      }
      
      this.loading = false;
    }, 800);
  }

  logout(): void {
    this.adminAuth.logout();
  }
}