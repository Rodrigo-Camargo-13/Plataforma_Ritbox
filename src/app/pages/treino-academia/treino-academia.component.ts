import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Treino {
  thumbnail?: string;
  id: number;
  titulo: string;
  descricao: string;
  duracao: string;
  calorias: string;
  nivel: string;
  arquivo_url: string;
  video_r2_key: string;
  youtube_url: string;
  tipo: 'pdf' | 'video';
}

@Component({
  selector: 'app-treino-academia',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './treino-academia.component.html',
  styleUrls: ['./treino-academia.component.scss']
})
export class TreinoAcademiaComponent implements OnInit {
  treinos: Treino[] = [];
  loading = true;
  menuAberto = false;
  
  // PDF Modal
  pdfAberto = false;
  pdfUrl: SafeResourceUrl | null = null;
  pdfTitulo = '';
  carregandoPdf = false;

  // Video Modal
  videoAberto = false;
  videoUrl: SafeResourceUrl | null = null;
  videoTitulo = '';
  carregandoVideo = false;

  constructor(
    private http: HttpClient, 
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.carregarTreinos();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarTreinos(): void {
    this.http.get<Treino[]>('/api/treinos-academia', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.treinos = (data || []).map(t => ({
          ...t,
          tipo: this.determinarTipo(t)
        }));
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  determinarTipo(treino: Treino): 'pdf' | 'video' {
    if (treino.arquivo_url && (treino.arquivo_url.includes('pdf') || treino.arquivo_url.endsWith('.pdf'))) {
      return 'pdf';
    }
    if (treino.video_r2_key || treino.youtube_url) {
      return 'video';
    }
    return 'pdf';
  }

  abrirConteudo(treino: Treino): void {
    if (treino.tipo === 'pdf') {
      this.visualizarPdf(treino);
    } else {
      this.visualizarVideo(treino);
    }
  }

  visualizarPdf(treino: Treino): void {
    if (!treino.arquivo_url) return;
    
    this.pdfTitulo = treino.titulo;
    this.carregandoPdf = true;
    this.pdfAberto = true;
    
    // Buscar URL assinada do R2
    this.http.get<{url: string}>('/api/pdf-url?key=' + encodeURIComponent(treino.arquivo_url), { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(res.url);
        this.carregandoPdf = false;
      },
      error: () => {
        this.carregandoPdf = false;
        this.pdfAberto = false;
        alert('Erro ao carregar PDF');
      }
    });
  }

  visualizarVideo(treino: Treino): void {
    this.videoTitulo = treino.titulo;
    this.carregandoVideo = true;
    this.videoAberto = true;

    if (treino.youtube_url) {
      const videoId = this.extrairYoutubeId(treino.youtube_url);
      this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/' + videoId + '?autoplay=1');
      this.carregandoVideo = false;
    } else if (treino.video_r2_key) {
      this.http.get<{url: string}>('/api/video-url?key=' + encodeURIComponent(treino.video_r2_key), { headers: this.getHeaders() }).subscribe({
        next: (res) => {
          this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(res.url);
          this.carregandoVideo = false;
        },
        error: () => {
          this.carregandoVideo = false;
          this.videoAberto = false;
          alert('Erro ao carregar vídeo');
        }
      });
    }
  }

  extrairYoutubeId(url: string): string {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  baixarPdf(treino: Treino): void {
    if (!treino.arquivo_url) return;
    
    this.http.get<{url: string}>('/api/pdf-url?key=' + encodeURIComponent(treino.arquivo_url), { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        window.open(res.url, '_blank');
      },
      error: () => {
        alert('Erro ao baixar PDF');
      }
    });
  }

  fecharPdf(): void {
    this.pdfAberto = false;
    this.pdfUrl = null;
  }

  fecharVideo(): void {
    this.videoAberto = false;
    this.videoUrl = null;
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
