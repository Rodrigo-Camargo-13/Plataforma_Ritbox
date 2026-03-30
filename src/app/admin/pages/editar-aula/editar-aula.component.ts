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
      <!-- MOBILE HEADER -->
      <header class="mobile-header">
        <button class="menu-toggle" (click)="menuAberto = !menuAberto">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <h2 class="mobile-logo">Gabi<span>Fit</span></h2>
        <span class="admin-badge">ADMIN</span>
      </header>

      <!-- OVERLAY -->
      <div class="overlay" [class.active]="menuAberto" (click)="menuAberto = false"></div>

      <!-- SIDEBAR -->
      <aside class="sidebar" [class.open]="menuAberto">
        <div class="sidebar-header">
          <h2 class="logo">Gabi<span>Fit</span></h2>
          <span class="admin-label">ADMIN</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" class="nav-item" (click)="menuAberto = false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/aulas" class="nav-item active" (click)="menuAberto = false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            <span>Gerenciar Aulas</span>
          </a>
          <a routerLink="/admin/alunas" class="nav-item" (click)="menuAberto = false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            <span>Gerenciar Alunas</span>
          </a>
          <a routerLink="/admin/nova-aula" class="nav-item" (click)="menuAberto = false">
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
          <div class="header-info">
            <a routerLink="/admin/aulas" class="back-link">← Voltar</a>
            <h1>Editar Aula</h1>
            <p>Atualize as informações da aula</p>
          </div>
        </header>

        <div *ngIf="carregando" class="loading">Carregando...</div>

        <div class="form-container" *ngIf="!carregando && aula">
          <div *ngIf="mensagem" class="mensagem" [class.sucesso]="tipoMensagem === 'sucesso'" [class.erro]="tipoMensagem === 'erro'">
            {{ mensagem }}
          </div>

          <form (ngSubmit)="salvar()">
            <!-- INFORMAÇÕES BÁSICAS -->
            <div class="form-section">
              <h3>Informações Básicas</h3>
              <div class="form-group">
                <label>Título da Aula *</label>
                <input type="text" [(ngModel)]="aula.titulo" name="titulo" required>
              </div>
              <div class="form-group">
                <label>Descrição</label>
                <textarea [(ngModel)]="aula.descricao" name="descricao" rows="3"></textarea>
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
                  <input type="text" [(ngModel)]="aula.categoria" name="categoria">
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

            <!-- MÓDULO E CONFIGURAÇÃO -->
            <div class="form-section">
              <h3>Módulo e Configuração</h3>
              <div class="form-row">
                <div class="form-group">
                  <label>Módulo/Programa</label>
                  <select [(ngModel)]="aula.programa" name="programa">
                    <option value="30dias">Treino 30 Dias</option>
                    <option value="21dias">Treino 21 Dias</option>
                    <option value="5dias">Treino 5 Dias</option>
                    <option value="treino_bimestral">Treino Bimestral</option>
                    <option value="treino_academia">Treinos Academia</option>
                    <option value="abdomen">Treino Abdômen</option>
                    <option value="cardapio">Cardápio</option>
                    <option value="campanha">Campanha</option>
                    <option value="mentoria">Mentoria</option>
                    <option value="aula_vivo">Aula ao Vivo</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Semana</label>
                  <select [(ngModel)]="aula.semana" name="semana">
                    <option [ngValue]="null">-</option>
                    <option *ngFor="let s of [1,2,3,4,5,6,7,8]" [ngValue]="s">Semana {{ s }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Dia da Semana</label>
                  <select [(ngModel)]="aula.dia_semana" name="dia_semana">
                    <option value="">-</option>
                    <option value="seg">Segunda</option>
                    <option value="ter">Terça</option>
                    <option value="qua">Quarta</option>
                    <option value="qui">Quinta</option>
                    <option value="sex">Sexta</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- VÍDEO -->
            <div class="form-section">
              <h3>Vídeo</h3>
              <div class="form-group">
                <label>URL do YouTube</label>
                <input type="text" [(ngModel)]="aula.youtube_url" name="youtube_url" (ngModelChange)="onYoutubeUrlChange()">
              </div>
              <div class="form-group">
                <label>Arquivo R2</label>
                <input type="text" [(ngModel)]="aula.video_r2_key" name="video_r2_key" placeholder="Ex: Cardio_30.mp4">
                <small style="color: #888;">Nome do arquivo no Cloudflare R2</small>
              </div>
              <div class="preview-container" *ngIf="aula.thumbnail">
                <label>Preview da Thumbnail</label>
                <img [src]="aula.thumbnail" alt="Thumbnail" class="thumbnail-preview">
              </div>
            </div>

            <!-- DICAS DA AULA -->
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

            <!-- STATUS -->
            <div class="form-section">
              <div class="status-toggle">
                <label class="toggle">
                  <input type="checkbox" [(ngModel)]="aula.ativa" name="ativa">
                  <span class="slider"></span>
                </label>
                <span class="status-label">Aula ativa (visível para as alunas)</span>
              </div>
            </div>

            <!-- AÇÕES -->
            <div class="form-actions">
              <button type="button" class="btn-danger" (click)="confirmarExclusao()">Excluir Aula</button>
              <div class="actions-right">
                <a routerLink="/admin/aulas" class="btn-secondary">Cancelar</a>
                <button type="submit" class="btn-primary" [disabled]="salvando">
                  {{ salvando ? 'Salvando...' : 'Salvar Alterações' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>

    <!-- MODAL DE EXCLUSÃO -->
    <div class="modal-overlay" *ngIf="mostrarModal" (click)="fecharModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir a aula "{{ aula?.titulo }}"?</p>
        <p class="warning">Esta ação não pode ser desfeita.</p>
        <div class="modal-actions">
          <button class="btn-secondary" (click)="fecharModal()">Cancelar</button>
          <button class="btn-danger" (click)="excluir()">Sim, Excluir</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./editar-aula.component.scss']
})
export class EditarAulaComponent implements OnInit {
  aula: Aula | null = null;
  carregando = true;
  salvando = false;
  mensagem = '';
  tipoMensagem = '';
  novaDica = '';
  mostrarModal = false;
  menuAberto = false;
  adminNome = '';
  adminEmail = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly aulasService: AulasService,
    private readonly adminAuth: AdminAuthService
  ) {}

  ngOnInit(): void {
    this.adminNome = this.adminAuth.getAdminNome();
    this.adminEmail = this.adminAuth.getAdminEmail();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carregarAula(+id);
    }
  }

  carregarAula(id: number): void {
    this.aulasService.getAulaPorId(id).subscribe({
      next: (aula) => {
        this.aula = aula;
        this.carregando = false;
      },
      error: () => {
        this.mensagem = 'Erro ao carregar aula';
        this.tipoMensagem = 'erro';
        this.carregando = false;
      }
    });
  }

  onYoutubeUrlChange(): void {
    if (this.aula && this.aula.youtube_url) {
      this.aula.youtube_id = this.aulasService.extrairYoutubeId(this.aula.youtube_url);
      if (this.aula.youtube_id) {
        this.aula.thumbnail = this.aulasService.gerarThumbnail(this.aula.youtube_id);
      }
    }
  }

  adicionarDica(): void {
    if (this.novaDica.trim() && this.aula) {
      if (!this.aula.dicas) this.aula.dicas = [];
      this.aula.dicas.push(this.novaDica.trim());
      this.novaDica = '';
    }
  }

  removerDica(index: number): void {
    if (this.aula && this.aula.dicas) {
      this.aula.dicas.splice(index, 1);
    }
  }

  salvar(): void {
    if (!this.aula) return;
    
    this.salvando = true;
    this.aulasService.atualizarAula(this.aula.id, this.aula).subscribe({
      next: () => {
        this.mensagem = 'Aula atualizada com sucesso!';
        this.tipoMensagem = 'sucesso';
        this.salvando = false;
        setTimeout(() => this.router.navigate(['/admin/aulas']), 1500);
      },
      error: () => {
        this.mensagem = 'Erro ao salvar. Tente novamente.';
        this.tipoMensagem = 'erro';
        this.salvando = false;
      }
    });
  }

  confirmarExclusao(): void {
    this.mostrarModal = true;
  }

  fecharModal(): void {
    this.mostrarModal = false;
  }

  excluir(): void {
    if (!this.aula) return;
    
    this.aulasService.removerAula(this.aula.id).subscribe({
      next: () => {
        this.router.navigate(['/admin/aulas']);
      },
      error: () => {
        this.mensagem = 'Erro ao excluir. Tente novamente.';
        this.tipoMensagem = 'erro';
        this.fecharModal();
      }
    });
  }

  logout(): void {
    this.adminAuth.logout();
  }
}
