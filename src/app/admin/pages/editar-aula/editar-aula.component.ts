import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AulasService, Aula } from '../../services/aulas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-editar-aula',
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
            <h1>Editar Aula</h1>
            <p>Atualize as informações da aula</p>
          </div>
          <div class="header-actions">
            <button class="btn-danger" (click)="confirmarExclusao()">Excluir</button>
            <a routerLink="/admin/aulas" class="btn-secondary">← Voltar</a>
          </div>
        </header>
        <div class="form-container" *ngIf="!carregando">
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
              <div class="dicas-list" *ngIf="aula.dicas && aula.dicas.length > 0">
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
                {{ salvando ? 'Salvando...' : 'Atualizar Aula' }}
              </button>
            </div>
          </form>
        </div>
        <div class="loading" *ngIf="carregando">
          <p>Carregando...</p>
        </div>
      </main>
    </div>
    <!-- Modal Excluir -->
    <div class="modal-overlay" *ngIf="mostrarModalExcluir" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Excluir Aula?</h3>
        <p>Tem certeza que deseja excluir esta aula?</p>
        <p class="modal-warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-cancel" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="executarExclusao()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./editar-aula.component.scss']
})
export class EditarAulaComponent implements OnInit {
  aulaId: number = 0;
  aula: Partial<Aula> = {
    titulo: '',
    descricao: '',
    youtube_url: '',
    youtube_id: '',
    thumbnail: '',
    duracao: '',
    nivel: 'Iniciante',
    calorias: '',
    categoria: '',
    dicas: [],
    ativa: true
  };
  novaDica = '';
  previewThumbnail = '';
  salvando = false;
  carregando = true;
  mensagem = '';
  tipoMensagem = '';
  mostrarModalExcluir = false;
  adminNome = '';
  adminEmail = '';

  constructor(
    private readonly aulasService: AulasService,
    private readonly adminAuth: AdminAuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    this.route.params.subscribe(params => {
      this.aulaId = Number(params['id']);
      if (this.aulaId) {
        this.carregarAula();
      }
    });
  }

  carregarAula(): void {
    this.aulasService.getAulaPorId(this.aulaId).subscribe({
      next: (aula) => {
        this.aula = { ...aula };
        this.previewThumbnail = aula.thumbnail;
        this.carregando = false;
      },
      error: () => {
        this.router.navigate(['/admin/aulas']);
      }
    });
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
    if (this.novaDica.trim() && this.aula.dicas) {
      this.aula.dicas.push(this.novaDica.trim());
      this.novaDica = '';
    }
  }

  removerDica(index: number): void {
    this.aula.dicas?.splice(index, 1);
  }

  salvar(): void {
    if (!this.validar()) return;
    this.salvando = true;
    this.aulasService.atualizarAula(this.aulaId, this.aula).subscribe({
      next: () => {
        this.mensagem = 'Aula atualizada com sucesso!';
        this.tipoMensagem = 'sucesso';
        setTimeout(() => this.router.navigate(['/admin/aulas']), 1500);
      },
      error: () => {
        this.mensagem = 'Erro ao atualizar aula. Tente novamente.';
        this.tipoMensagem = 'erro';
        this.salvando = false;
      }
    });
  }

  validar(): boolean {
    if (!this.aula.titulo?.trim()) {
      this.mensagem = 'Título é obrigatório';
      this.tipoMensagem = 'erro';
      return false;
    }
    if (!this.aula.youtube_url?.trim()) {
      this.mensagem = 'URL do YouTube é obrigatória';
      this.tipoMensagem = 'erro';
      return false;
    }
    return true;
  }

  confirmarExclusao(): void {
    this.mostrarModalExcluir = true;
  }

  executarExclusao(): void {
    this.aulasService.removerAula(this.aulaId).subscribe({
      next: () => this.router.navigate(['/admin/aulas']),
      error: () => {
        this.mensagem = 'Erro ao excluir aula.';
        this.tipoMensagem = 'erro';
        this.mostrarModalExcluir = false;
      }
    });
  }

  fecharModal(): void {
    this.mostrarModalExcluir = false;
  }

  logout(): void {
    this.adminAuth.logout();
  }
}