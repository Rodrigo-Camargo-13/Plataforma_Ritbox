import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Aula {
  id: number;
  titulo: string;
  descricao: string;
  video_url: string;
  duracao?: string;
  thumbnail?: string;
  data_aula?: string;
  calorias?: string;
}

@Component({
  selector: 'app-campanha',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './campanha.component.html',
  styleUrls: ['./campanha.component.scss']
})
export class CampanhaComponent implements OnInit {
  aulas: Aula[] = [];
  loading = true;
  menuAberto = false;
  videoAberto = false;
  videoUrl: SafeResourceUrl | null = null;
  videoTitulo = '';

  diasSemana: {[key: number]: string} = {
    0: 'Domingo',
    1: 'Segunda-feira',
    2: 'Terça-feira',
    3: 'Quarta-feira',
    4: 'Quinta-feira',
    5: 'Sexta-feira',
    6: 'Sábado'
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

  toggleMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  carregarAulas(): void {
    this.http.get<Aula[]>('/api/campanha', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.aulas = data || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getYoutubeId(url: string): string {
    if (!url) return '';
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|live\/)|youtu\.be\/)([^&?\/]+)/);
    return match ? match[1] : '';
  }

  getDiaSemana(data: string): string {
    if (!data) return '';
    // Corrige timezone: parseia como data local, não UTC
    const partes = data.split('-');
    const d = new Date(parseInt(partes[0]), parseInt(partes[1]) - 1, parseInt(partes[2]));
    return this.diasSemana[d.getDay()] || '';
  }

  formatarData(data: string): string {
    if (!data) return '';
    // Corrige timezone: parseia como data local, não UTC
    const partes = data.split('-');
    const d = new Date(parseInt(partes[0]), parseInt(partes[1]) - 1, parseInt(partes[2]));
    return d.toLocaleDateString('pt-BR');
  }

  abrirVideo(aula: Aula): void {
    const videoId = this.getYoutubeId(aula.video_url);
    if (!videoId) return;
    this.videoTitulo = aula.titulo;
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    this.videoAberto = true;
  }

  fecharVideo(): void {
    this.videoAberto = false;
    this.videoUrl = null;
  }

  irParaHub(): void {
    this.router.navigate(['/hub']);
  }

  logout(): void {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    this.router.navigate(['/login']);
  }
}
