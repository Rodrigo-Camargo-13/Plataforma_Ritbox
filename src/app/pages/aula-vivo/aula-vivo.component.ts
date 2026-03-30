import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface AulaVivo {
  id: number;
  titulo: string;
  descricao: string;
  youtube_live_url: string;
  data_aula: string;
  semana: number;
  dia_semana: string;
  duracao: string;
  calorias: string;
}

@Component({
  selector: 'app-aula-vivo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './aula-vivo.component.html',
  styleUrls: ['./aula-vivo.component.scss']
})
export class AulaVivoComponent implements OnInit {
  aulas: AulaVivo[] = [];
  menuAberto = false;
  loading = true;
  
  // Visualizador
  videoAberto = false;
  youtubeUrl: SafeResourceUrl | null = null;
  videoTitulo = '';
  youtubeLinkExterno = '';

  diasSemana: {[key: string]: string} = {
    'seg': 'Segunda-feira',
    'ter': 'Terça-feira',
    'qua': 'Quarta-feira',
    'qui': 'Quinta-feira',
    'sex': 'Sexta-feira',
    'sab': 'Sábado',
    'dom': 'Domingo'
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.carregarAulas();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarAulas(): void {
    this.http.get<AulaVivo[]>('/api/aulas-vivo', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.aulas = data || [];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  abrirAula(aula: AulaVivo): void {
    if (aula.youtube_live_url) {
      this.videoTitulo = aula.titulo;
      this.youtubeLinkExterno = aula.youtube_live_url;
      const videoId = this.extrairYoutubeId(aula.youtube_live_url);
      if (videoId) {
        this.youtubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://www.youtube.com/embed/' + videoId + '?autoplay=1'
        );
      }
      this.videoAberto = true;
    }
  }

  extrairYoutubeId(url: string): string {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  fecharVideo(): void {
    this.videoAberto = false;
    this.youtubeUrl = null;
  }

  abrirYoutube(): void {
    if (this.youtubeLinkExterno) {
      window.open(this.youtubeLinkExterno, '_blank');
    }
  }

  getNomeDia(dia: string): string {
    return this.diasSemana[dia] || dia;
  }

  formatarData(data: string): string {
    if (!data) return '';
    const d = new Date(data);
    return d.toLocaleDateString('pt-BR');
  }

  irParaHub(): void {
    this.router.navigate(['/hub']);
  }

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    this.router.navigate(['/login']);
  }
}
