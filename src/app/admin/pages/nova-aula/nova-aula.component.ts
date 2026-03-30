import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AulasService } from '../../services/aulas.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-nova-aula',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/aulas" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            <span>Gerenciar Aulas</span>
          </a>
          <a routerLink="/admin/alunas" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            <span>Gerenciar Alunas</span>
          </a>
          <a routerLink="/admin/planos" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            <span>Gerenciar Planos</span>
          </a>
          <a routerLink="/admin/nova-aula" routerLinkActive="active" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            <span>Nova Aula</span>
          </a>
          <a routerLink="/admin/capas" class="nav-item" (click)="fecharMenu()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            <span>Capas dos Produtos</span>
          </a>
        </nav>
        <div class="sidebar-footer">
          <button class="btn-logout" (click)="logout()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Sair</span>
          </button>
        </div>
      </aside>
      <main class="main-content">
        <header class="content-header">
          <div>
            <h1>Novo Conteúdo</h1>
            <p>Adicione uma nova aula, receita ou treino</p>
          </div>
        </header>
        <div class="mensagem" *ngIf="mensagem" [class.sucesso]="tipoMensagem === 'sucesso'" [class.erro]="tipoMensagem === 'erro'">{{ mensagem }}</div>
        <form (ngSubmit)="salvar()" class="form-container">
          <div class="form-section">
            <h3>Tipo de Conteúdo</h3>
            <div class="modulo-selector">
              <label class="modulo-option" *ngFor="let mod of modulosDisponiveis" [class.active]="aula.modulo === mod.value">
                <input type="radio" [(ngModel)]="aula.modulo" name="modulo" [value]="mod.value" (change)="onModuloChange()">
                <span class="modulo-icon">{{ mod.icone }}</span>
                <span class="modulo-nome">{{ mod.nome }}</span>
              </label>
            </div>
          </div>
          <div class="form-section" *ngIf="mostrarConfigProgramaTreino()">
            <h3>Configuração do Programa</h3>
            <div class="form-row">
              <div class="form-group" *ngIf="aula.modulo !== '5dias'">
                <label>Semana *</label>
                <select [(ngModel)]="aula.semana" name="semana">
                  <option [value]="null">Selecione...</option>
                  <option *ngFor="let s of getSemanasDisponiveis()" [value]="s">Semana {{ s }}</option>
                </select>
              </div>
              <div class="form-group">
                <label>Dia da Semana *</label>
                <select [(ngModel)]="aula.dia_semana" name="dia_semana">
                  <option value="">Selecione...</option>
                  <option value="seg">Segunda</option>
                  <option value="ter">Terça</option>
                  <option value="qua">Quarta</option>
                  <option value="qui">Quinta</option>
                  <option value="sex">Sexta</option>
                </select>
              </div>
            </div>
          </div>
          <div class="form-section" *ngIf="aula.modulo === 'abdomen'">
            <h3>Treino Abdômen</h3>
            <div class="form-group">
              <label>URL do YouTube *</label>
              <input type="text" [(ngModel)]="aula.youtube_url" name="youtube_url" placeholder="https://www.youtube.com/watch?v=..." (change)="onYoutubeUrlChange()">
            </div>
          </div>
          <div class="form-section" *ngIf="aula.modulo === 'aula_vivo'">
            <h3>Aula ao Vivo</h3>
            <div class="form-group">
              <label>URL do YouTube Live *</label>
              <input type="text" [(ngModel)]="aula.youtube_live_url" name="youtube_live_url" placeholder="https://www.youtube.com/live/...">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Data</label>
                <input type="date" [(ngModel)]="aula.data_aula" name="data_aula">
              </div>
              <div class="form-group">
                <label>Semana</label>
                <select [(ngModel)]="aula.semana" name="semana">
                  <option [value]="null">Selecione...</option>
                  <option *ngFor="let s of [1,2,3,4]" [value]="s">Semana {{ s }}</option>
                </select>
              </div>
              <div class="form-group">
                <label>Dia</label>
                <select [(ngModel)]="aula.dia_semana" name="dia_semana">
                  <option value="">Selecione...</option>
                  <option value="seg">Segunda</option>
                  <option value="ter">Terça</option>
                  <option value="qua">Quarta</option>
                  <option value="qui">Quinta</option>
                  <option value="sex">Sexta</option>
                  <option value="sab">Sábado</option>
                  <option value="dom">Domingo</option>
                </select>
              </div>
            </div>
          </div>
          <div class="form-section" *ngIf="aula.modulo === 'campanha'">
            <h3>Campanha</h3>
            <div class="form-group">
              <label>URL do YouTube *</label>
              <input type="text" [(ngModel)]="aula.youtube_live_url" name="youtube_live_url" placeholder="https://www.youtube.com/watch?v=...">
            </div>
            <div class="form-group">
              <label>Data (opcional)</label>
              <input type="date" [(ngModel)]="aula.data_aula" name="data_aula">
            </div>
          </div>
          <div class="form-section" *ngIf="aula.modulo === 'treino_academia'">
            <h3>Tipo de Conteúdo</h3>
            <div class="tipo-toggle">
              <label [class.active]="aula.tipoConteudo === 'pdf'">
                <input type="radio" [(ngModel)]="aula.tipoConteudo" name="tipoConteudo" value="pdf">
                📄 PDF (Ficha de Treino)
              </label>
              <label [class.active]="aula.tipoConteudo === 'video'">
                <input type="radio" [(ngModel)]="aula.tipoConteudo" name="tipoConteudo" value="video">
                🎬 Vídeo
              </label>
            </div>
          </div>
          <div class="form-section" *ngIf="mostrarUploadPdf()">
            <h3>Upload do PDF</h3>
            <div class="upload-area" (click)="pdfInput.click()" [class.uploaded]="uploadCompletoPdf">
              <input type="file" #pdfInput accept="application/pdf" (change)="onPdfSelected($event)" style="display:none">
              <div *ngIf="!uploading && !uploadCompletoPdf">
                <p>📄 Clique ou arraste o PDF aqui</p>
                <p style="font-size: 0.85rem; opacity: 0.7;">Máximo 50MB</p>
              </div>
              <div *ngIf="uploading && !uploadCompletoPdf">
                <p>⏳ Enviando PDF...</p>
              </div>
              <div *ngIf="uploadCompletoPdf">
                <p>✅ {{ selectedFileName }}</p>
                <button type="button" (click)="trocarPdf($event)">Trocar PDF</button>
              </div>
            </div>
          </div>
          <div class="form-section" *ngIf="mostrarUploadVideo()">
            <h3>Vídeo</h3>
            <div class="tipo-toggle">
              <label [class.active]="aula.tipoVideo === 'youtube'">
                <input type="radio" [(ngModel)]="aula.tipoVideo" name="tipoVideo" value="youtube">
                🔗 YouTube
              </label>
              <label [class.active]="aula.tipoVideo === 'r2'">
                <input type="radio" [(ngModel)]="aula.tipoVideo" name="tipoVideo" value="r2">
                📤 Upload
              </label>
              <label [class.active]="aula.tipoVideo === 'r2key'">
                <input type="radio" [(ngModel)]="aula.tipoVideo" name="tipoVideo" value="r2key">
                🔑 Chave R2
              </label>
            </div>
            <div class="form-group" *ngIf="aula.tipoVideo === 'youtube'">
              <label>URL do YouTube *</label>
              <input type="text" [(ngModel)]="aula.youtube_url" name="youtube_url" placeholder="https://www.youtube.com/watch?v=..." (change)="onYoutubeUrlChange()">
            </div>
            <div class="form-group" *ngIf="aula.tipoVideo === 'r2key'">
              <label>Nome do Arquivo no Cloudflare R2 *</label>
              <input type="text" [(ngModel)]="aula.video_r2_key" name="video_r2_key" placeholder="Ex: Cardio_30.mp4">
              <small style="color: #888;">Digite exatamente o nome do arquivo como aparece no Cloudflare R2</small>
            </div>
            <div class="upload-area" *ngIf="aula.tipoVideo === 'r2'" (click)="videoInput.click()" [class.uploaded]="uploadCompleto">
              <input type="file" #videoInput accept="video/*" (change)="onVideoSelected($event)" style="display:none">
              <div *ngIf="!uploading && !uploadCompleto">
                <p>🎬 Clique para selecionar vídeo</p>
                <p style="font-size: 0.85rem; opacity: 0.7;">Máximo 5GB</p>
              </div>
              <div *ngIf="uploading && !uploadCompleto">
                <p>⏳ Enviando... {{ uploadProgress }}%</p>
                <div class="progress-bar"><div [style.width.%]="uploadProgress"></div></div>
              </div>
              <div *ngIf="uploadCompleto">
                <p>✅ {{ selectedFileName }}</p>
                <button type="button" (click)="trocarVideo($event)">Trocar Vídeo</button>
              </div>
            </div>
          </div>
          <div class="form-section">
            <h3>Informações Básicas</h3>
            <div class="form-group">
              <label>Título *</label>
              <input type="text" [(ngModel)]="aula.titulo" name="titulo" placeholder="Digite o título...">
            </div>
            <div class="form-group">
              <label>Descrição</label>
              <textarea [(ngModel)]="aula.descricao" name="descricao" rows="3" placeholder="Descreva o conteúdo..."></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Nível</label>
                <select [(ngModel)]="aula.nivel" name="nivel">
                  <option value="">Selecione...</option>
                  <option value="Iniciante">Iniciante</option>
                  <option value="Intermediario">Intermediário</option>
                  <option value="Avancado">Avançado</option>
                </select>
              </div>
              <div class="form-group">
                <label>Duração</label>
                <input type="text" [(ngModel)]="aula.duracao" name="duracao" placeholder="Ex: 45 min">
              </div>
              <div class="form-group">
                <label>Calorias</label>
                <input type="text" [(ngModel)]="aula.calorias" name="calorias" placeholder="Ex: 350 kcal">
              </div>
            </div>
            <div class="form-group">
              <label>Categoria</label>
              <input type="text" [(ngModel)]="aula.categoria" name="categoria" placeholder="Ex: HIIT, Força, Cardio">
            </div>
          </div>
          <div class="form-section">
            <h3>Dicas (opcional)</h3>
            <div class="dicas-list" *ngIf="aula.dicas.length > 0">
              <div *ngFor="let dica of aula.dicas; let i = index" class="dica-item">
                <span>{{ i + 1 }}. {{ dica }}</span>
                <button type="button" (click)="removerDica(i)">✕</button>
              </div>
            </div>
            <div class="dicas-input">
              <input type="text" [(ngModel)]="novaDica" name="novaDica" placeholder="Adicione uma nova dica..." (keyup.enter)="adicionarDica()">
              <button type="button" (click)="adicionarDica()">+</button>
            </div>
          </div>
          <div class="form-section">
            <div class="form-group checkbox-group">
              <label><input type="checkbox" [(ngModel)]="aula.ativa" name="ativa"> Conteúdo ativo (visível para alunas)</label>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn-secondary" routerLink="/admin/aulas">Cancelar</button>
            <button type="submit" class="btn-primary" [disabled]="salvando">{{ salvando ? 'Salvando...' : 'Salvar Conteúdo' }}</button>
          </div>
        </form>
      </main>
    </div>
  `,
  styleUrls: ['./nova-aula.component.scss']
})
export class NovaAulaComponent implements OnInit {
  menuAberto = false;
  mensagem = '';
  tipoMensagem = '';
  aula: any = {
    modulo: '',
    titulo: '',
    descricao: '',
    youtube_url: '',
    youtube_id: '',
    youtube_live_url: '',
    thumbnail: '',
    duracao: '',
    nivel: '',
    calorias: '',
    categoria: '',
    dicas: [],
    ativa: true,
    video_r2_key: '',
    pdf_url: '',
    semana: null,
    dia_semana: '',
    data_aula: '',
    is_aula_vivo: 0,
    tipoVideo: 'youtube',
    tipoConteudo: 'pdf'
  };
  modulosDisponiveis = [
    { value: '30dias', nome: 'Treino 30 Dias', icone: '🏆', cor: '#ff3cac' },
    { value: '21dias', nome: 'Treino 21 Dias', icone: '💪', cor: '#784ba0' },
    { value: '5dias', nome: 'Treino 5 Dias', icone: '🚀', cor: '#2b86c5' },
    { value: 'abdomen', nome: 'Treino Abdômen', icone: '🔥', cor: '#ff6b6b' },
    { value: 'aula_vivo', nome: 'Aula ao Vivo', icone: '📹', cor: '#34e0b4' },
    { value: 'cardapio', nome: 'Cardápio Fit', icone: '🍽️', cor: '#ffa726' },
    { value: 'treino_academia', nome: 'Treinos Academia', icone: '🏋️', cor: '#9c27b0' },
    { value: 'treino_bimestral', nome: 'Treino Bimestral', icone: '📅', cor: '#ff6b35' },
    { value: 'mentoria', nome: 'Mentoria', icone: '👩‍🏫', cor: '#e91e63' },
    { value: 'campanha', nome: 'Campanha', icone: '🎯', cor: '#e91e63' }
  ];
  novaDica = '';
  previewThumbnail = '';
  salvando = false;
  uploading = false;
  uploadProgress = 0;
  uploadCompleto = false;
  uploadCompletoPdf = false;
  selectedFileName = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private aulasService: AulasService,
    private adminAuth: AdminAuthService
  ) {}

  ngOnInit(): void {}

  toggleMenu(): void { this.menuAberto = !this.menuAberto; }
  fecharMenu(): void { this.menuAberto = false; }

  onModuloChange(): void {
    this.aula.is_aula_vivo = this.aula.modulo === 'aula_vivo' ? 1 : 0;
    if (this.aula.modulo === '5dias') this.aula.semana = 1;
  }

  getSemanasDisponiveis(): number[] {
    if (this.aula.modulo === '30dias') return [1, 2, 3, 4];
    if (this.aula.modulo === 'treino_bimestral') return [1, 2, 3, 4, 5, 6, 7, 8];
    if (this.aula.modulo === '21dias') return [1, 2, 3];
    return [1];
  }

  mostrarConfigProgramaTreino(): boolean {
    return ['30dias', '21dias', '5dias', 'treino_bimestral'].includes(this.aula.modulo);
  }

  mostrarUploadPdf(): boolean {
    return this.aula.modulo === 'cardapio' || (this.aula.modulo === 'treino_academia' && this.aula.tipoConteudo === 'pdf');
  }

  mostrarUploadVideo(): boolean {
    if (this.aula.modulo === 'treino_academia') return this.aula.tipoConteudo === 'video';
    return ['30dias', '21dias', '5dias', 'abdomen', 'treino_bimestral'].includes(this.aula.modulo);
  }

  onYoutubeUrlChange(): void {
    if (this.aula.youtube_url) {
      this.aula.youtube_id = this.aulasService.extrairYoutubeId(this.aula.youtube_url);
      if (this.aula.youtube_id) {
        this.aula.thumbnail = this.aulasService.gerarThumbnail(this.aula.youtube_id);
        this.previewThumbnail = this.aula.thumbnail;
      }
    } else {
      this.aula.youtube_id = '';
      this.aula.thumbnail = '';
      this.previewThumbnail = '';
    }
  }

  onPdfSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;
    this.uploading = true;
    this.selectedFileName = file.name;
    const formData = new FormData();
    formData.append('pdf', file);
    this.http.post<{success: boolean; pdf_url: string}>('/api/upload-pdf', formData).subscribe({
      next: (res) => {
        this.aula.pdf_url = res.pdf_url;
        this.uploading = false;
        this.uploadCompletoPdf = true;
      },
      error: () => {
        this.uploading = false;
        this.mensagem = 'Erro ao enviar PDF';
        this.tipoMensagem = 'erro';
      }
    });
  }

  trocarPdf(event: Event): void {
    event.stopPropagation();
    this.uploadCompletoPdf = false;
    this.aula.pdf_url = '';
    this.selectedFileName = '';
  }

  onVideoSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedFileName = file.name;
    this.uploading = true;
    this.uploadProgress = 0;
    const formData = new FormData();
    formData.append('video', file);
    this.http.post<{success: boolean; video_r2_key: string; thumbnail: string}>('/api/upload-video', formData, {
      reportProgress: true,
      observe: 'events'
    }).subscribe({
      next: (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.uploadProgress = Math.round((event.loaded / event.total) * 100);
        }
        if (event.type === HttpEventType.Response) {
          this.uploading = false;
          this.uploadCompleto = true;
          this.aula.video_r2_key = event.body.video_r2_key;
          this.aula.thumbnail = event.body.thumbnail;
          this.mensagem = 'Vídeo enviado com sucesso!';
          this.tipoMensagem = 'sucesso';
        }
      },
      error: (err) => {
        this.uploading = false;
        this.mensagem = 'Erro ao enviar vídeo: ' + (err.error?.error || err.message);
        this.tipoMensagem = 'erro';
      }
    });
  }

  trocarVideo(event: Event): void {
    event.stopPropagation();
    this.uploadCompleto = false;
    this.aula.video_r2_key = '';
    this.aula.thumbnail = '';
  }

  adicionarDica(): void {
    if (this.novaDica.trim()) {
      this.aula.dicas.push(this.novaDica.trim());
      this.novaDica = '';
    }
  }

  removerDica(i: number): void {
    this.aula.dicas.splice(i, 1);
  }

  salvar(): void {
    if (!this.validar()) return;
    this.salvando = true;
    const dados: any = { ...this.aula, programa: this.aula.modulo, is_aula_vivo: this.aula.modulo === 'aula_vivo' ? 1 : 0 };
    this.aulasService.adicionarAula(dados).subscribe({
      next: () => {
        this.mensagem = 'Conteúdo salvo com sucesso!';
        this.tipoMensagem = 'sucesso';
        setTimeout(() => this.router.navigate(['/admin/aulas']), 1500);
      },
      error: (err) => {
        console.error('Erro:', err);
        this.mensagem = 'Erro ao salvar. Tente novamente.';
        this.tipoMensagem = 'erro';
        this.salvando = false;
      }
    });
  }

  validar(): boolean {
    if (!this.aula.modulo) { this.mensagem = 'Selecione o tipo de conteúdo'; this.tipoMensagem = 'erro'; return false; }
    if (!this.aula.titulo.trim()) { this.mensagem = 'Título é obrigatório'; this.tipoMensagem = 'erro'; return false; }
    if (this.mostrarConfigProgramaTreino() && this.aula.modulo !== '5dias' && !this.aula.semana) { this.mensagem = 'Selecione a semana'; this.tipoMensagem = 'erro'; return false; }
    if (this.mostrarConfigProgramaTreino() && !this.aula.dia_semana) { this.mensagem = 'Selecione o dia da semana'; this.tipoMensagem = 'erro'; return false; }
    if (this.aula.modulo === 'aula_vivo' && !this.aula.youtube_live_url) { this.mensagem = 'URL da live é obrigatória'; this.tipoMensagem = 'erro'; return false; }
    if (this.aula.modulo === 'campanha' && !this.aula.youtube_live_url) { this.mensagem = 'URL do YouTube é obrigatória'; this.tipoMensagem = 'erro'; return false; }
    if (this.mostrarUploadPdf() && !this.aula.pdf_url) { this.mensagem = 'Faça upload do PDF'; this.tipoMensagem = 'erro'; return false; }
    if (this.mostrarUploadVideo() && this.aula.tipoVideo === 'youtube' && !this.aula.youtube_url.trim()) { this.mensagem = 'URL do YouTube é obrigatória'; this.tipoMensagem = 'erro'; return false; }
    if (this.mostrarUploadVideo() && this.aula.tipoVideo === 'r2' && !this.aula.video_r2_key.trim()) { this.mensagem = 'Faça upload do vídeo'; this.tipoMensagem = 'erro'; return false; }
    return true;
  }

  logout(): void { this.adminAuth.logout(); }
}
