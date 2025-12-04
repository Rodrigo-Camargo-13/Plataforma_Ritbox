import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AulasService } from '../../services/aulas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-nova-aula',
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
            <h1>Nova Aula</h1>
            <p>Adicione uma nova aula ao catálogo</p>
          </div>
          <a routerLink="/admin/aulas" class="btn-secondary">← Voltar</a>
        </header>
        <div class="form-container">
          <div *ngIf="mensagem" class="mensagem" [class.sucesso]="tipoMensagem === 'sucesso'" [class.erro]="tipoMensagem === 'erro'">
            {{ mensagem }}
          </div>
          <form (ngSubmit)="salvar()">
            <div class="form-section">
              <h3>Informações Básicas</h3>
              <div class="form-group">
                <label>Título da Aula *</label>
                <input type="text" [(ngModel)]="aula.titulo" name="titulo" placeholder="Ex: Treino HIIT para Iniciantes">
              </div>
              <div class="form-group">
                <label>Descrição</label>
                <textarea [(ngModel)]="aula.descricao" name="descricao" rows="3" placeholder="Descreva a aula..."></textarea>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Nível</label>
                  <select [(ngModel)]="aula.nivel" name="nivel">
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediario">Intermediário</option>
                    <option value="Avancado">Avançado</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Categoria</label>
                  <input type="text" [(ngModel)]="aula.categoria" name="categoria" placeholder="Ex: HIIT, Yoga, Dança">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Duração</label>
                  <input type="text" [(ngModel)]="aula.duracao" name="duracao" placeholder="Ex: 30 min">
                </div>
                <div class="form-group">
                  <label>Calorias</label>
                  <input type="text" [(ngModel)]="aula.calorias" name="calorias" placeholder="Ex: 300 kcal">
                </div>
              </div>
            </div>
            <div class="form-section">
              <h3>Vídeo do YouTube</h3>
              <div class="form-group">
                <label>URL do Vídeo *</label>
                <input type="text" [(ngModel)]="aula.youtube_url" name="youtube_url" placeholder="https://www.youtube.com/watch?v=..." (ngModelChange)="onYoutubeUrlChange()">
              </div>
              <div class="preview-container" *ngIf="previewThumbnail">
                <label>Preview da Thumbnail</label>
                <img [src]="previewThumbnail" alt="Thumbnail">
              </div>
            </div>
            <div class="form-section">
              <h3>Dicas da Aula</h3>
              <div class="dicas-input">
                <input type="text" [(ngModel)]="novaDica" name="novaDica" placeholder="Adicione uma dica..." (keyup.enter)="adicionarDica()">
                <button type="button" class="btn-add" (click)="adicionarDica()">+</button>
              </div>
              <div class="dicas-list" *ngIf="aula.dicas.length > 0">
                <div class="dica-item" *ngFor="let dica of aula.dicas; let i = index">
                  <span>{{ dica }}</span>
                  <button type="button" class="btn-remove" (click)="removerDica(i)">×</button>
                </div>
              </div>
            </div>
            <div class="form-section">
              <div class="form-group checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" [(ngModel)]="aula.ativa" name="ativa">
                  <span>Aula ativa (visível para as alunas)</span>
                </label>
              </div>
            </div>
            <div class="form-actions">
              <a routerLink="/admin/aulas" class="btn-cancel">Cancelar</a>
              <button type="submit" class="btn-save" [disabled]="salvando">
                {{ salvando ? 'Salvando...' : 'Salvar Aula' }}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  `,
  styleUrls: ['./nova-aula.component.scss']
})
export class NovaAulaComponent implements OnInit {
  aula = {
    titulo: '',
    descricao: '',
    youtube_url: '',
    youtube_id: '',
    thumbnail: '',
    duracao: '',
    nivel: 'Iniciante' as 'Iniciante' | 'Intermediario' | 'Avancado',
    calorias: '',
    categoria: '',
    dicas: [] as string[],
    ativa: true
  };
  novaDica = '';
  previewThumbnail = '';
  salvando = false;
  mensagem = '';
  tipoMensagem = '';
  adminNome = '';
  adminEmail = '';

  constructor(
    private readonly aulasService: AulasService,
    private readonly adminAuth: AdminAuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
  }

  onYoutubeUrlChange(): void {
    if (this.aula.youtube_url) {
      this.aula.youtube_id = this.aulasService.extrairYoutubeId(this.aula.youtube_url);
      if (this.aula.youtube_id) {
        this.aula.thumbnail = this.aulasService.gerarThumbnail(this.aula.youtube_id);
        this.previewThumbnail = this.aula.thumbnail;
      }
    }
  }

  adicionarDica(): void {
    if (this.novaDica.trim()) {
      this.aula.dicas.push(this.novaDica.trim());
      this.novaDica = '';
    }
  }

  removerDica(index: number): void {
    this.aula.dicas.splice(index, 1);
  }

  salvar(): void {
    if (!this.validar()) return;
    this.salvando = true;
    this.aulasService.adicionarAula(this.aula).subscribe({
      next: () => {
        this.mensagem = 'Aula criada com sucesso!';
        this.tipoMensagem = 'sucesso';
        setTimeout(() => this.router.navigate(['/admin/aulas']), 1500);
      },
      error: () => {
        this.mensagem = 'Erro ao criar aula. Tente novamente.';
        this.tipoMensagem = 'erro';
        this.salvando = false;
      }
    });
  }

  validar(): boolean {
    if (!this.aula.titulo.trim()) {
      this.mensagem = 'Título é obrigatório';
      this.tipoMensagem = 'erro';
      return false;
    }
    if (!this.aula.youtube_url.trim()) {
      this.mensagem = 'URL do YouTube é obrigatória';
      this.tipoMensagem = 'erro';
      return false;
    }
    if (!this.aula.youtube_id) {
      this.mensagem = 'URL do YouTube inválida';
      this.tipoMensagem = 'erro';
      return false;
    }
    return true;
  }

  logout(): void {
    this.adminAuth.logout();
  }
}