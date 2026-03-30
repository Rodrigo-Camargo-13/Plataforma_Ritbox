import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AulasService, Aula } from '../../admin/services/aulas.service';
import { AlunasService } from '../../admin/services/alunas.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent implements OnInit {
  videos: Aula[] = [];
  videosFiltrados: Aula[] = [];
  termoBusca = '';
  filtroCategoria = '';
  menuAberto = false;
  filtroAtivo = 'todos';
  userEmail = '';
  aulasConcluidas: number[] = [];
  diasRestantes: number | null = null;
  mostrarBanner = false;
  
  // Controle de acesso
  planoUsuario = '';
  temAcessoTotal = false;
  mostrarModalBloqueio = false;
  loading = true;

  constructor(
    private readonly aulasService: AulasService,
    private readonly alunasService: AlunasService,
    private readonly router: Router,
    private readonly http: HttpClient
  ) {}

  ngOnInit(): void {
    this.verificarAcesso();
    const usuario = this.alunasService.getUsuarioLogado();
    this.userEmail = usuario?.email || '';
    this.carregarConclusoes();
    this.carregarAssinatura();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  verificarAcesso(): void {
    this.http.get<{plano: string, temAcessoTotal: boolean}>('/api/verificar-acesso-videos', { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        this.planoUsuario = res.plano || '';
        this.temAcessoTotal = res.temAcessoTotal;
        
        if (this.temAcessoTotal) {
          this.carregarVideos();
        } else {
          this.mostrarModalBloqueio = true;
          this.loading = false;
        }
      },
      error: () => {
        this.mostrarModalBloqueio = true;
        this.loading = false;
      }
    });
  }

  carregarVideos(): void {
    this.aulasService.getAulasAtivas().subscribe({
      next: (aulas) => {
        this.videos = aulas;
        this.videosFiltrados = aulas;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar vídeos:', err);
        this.loading = false;
      }
    });
  }

  filtrar(categoria?: string): void {
    if (categoria) {
      this.filtroAtivo = categoria;
      this.filtroCategoria = categoria === 'todos' ? '' : categoria;
    }
    this.videosFiltrados = this.videos.filter(v => {
      const matchBusca = !this.termoBusca ||
        v.titulo.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        v.descricao.toLowerCase().includes(this.termoBusca.toLowerCase());
      const matchCategoria = !this.filtroCategoria || v.categoria?.toLowerCase().includes(this.filtroCategoria.toLowerCase());
      return matchBusca && matchCategoria;
    });
  }

  abrirVideo(id: number): void {
    this.router.navigate(['/video-player', id]);
  }

  carregarAssinatura(): void {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) return;
    this.http.get<{diasRestantes: number | null}>('/api/minha-assinatura', { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        this.diasRestantes = res.diasRestantes;
        this.mostrarBanner = res.diasRestantes !== null && res.diasRestantes <= 7;
      },
      error: () => {}
    });
  }

  fecharBanner(): void {
    this.mostrarBanner = false;
  }

  carregarConclusoes(): void {
    const token = localStorage.getItem('ritbox_user_token');
    if (!token) return;
    this.http.get<{aulasConcluidas: number[]}>('/api/minhas-conclusoes', { headers: this.getHeaders() }).subscribe({
      next: (res) => this.aulasConcluidas = res.aulasConcluidas,
      error: () => {}
    });
  }

  isConcluida(aulaId: number): boolean {
    return this.aulasConcluidas.includes(aulaId);
  }

  irParaPlanos(): void {
    this.router.navigate(['/planos']);
  }

  irParaProgramas(): void {
    this.router.navigate(['/programas']);
  }

  logout(): void {
    this.alunasService.logout();
    this.router.navigate(['/login']);
  }
}
