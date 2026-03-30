import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Conteudo {
  id: number;
  titulo: string;
  descricao: string;
  thumbnail: string;
  duracao: string;
  calorias: string;
  nivel: string;
  arquivo_url: string;
}

@Component({
  selector: 'app-cardapio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.scss']
})
export class CardapioComponent implements OnInit {
  conteudos: Conteudo[] = [];
  loading = true;
  menuAberto = false;
  
  pdfAberto = false;
  pdfUrl: SafeResourceUrl | null = null;
  pdfTitulo = '';
  carregandoPdf = false;

  constructor(
    private http: HttpClient, 
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.carregarConteudos();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarConteudos(): void {
    this.http.get<Conteudo[]>('/api/cardapio', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.conteudos = data || [];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  visualizarPdf(conteudo: Conteudo): void {
    if (!conteudo.arquivo_url) return;
    
    this.pdfTitulo = conteudo.titulo;
    this.carregandoPdf = true;
    this.pdfAberto = true;
    
    // Se começa com /pdfs/ é local, senão busca URL assinada do R2
    if (conteudo.arquivo_url.startsWith('/pdfs/')) {
      this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(conteudo.arquivo_url);
      this.carregandoPdf = false;
    } else {
      // Buscar URL assinada do R2
      this.http.get<{url: string}>('/api/pdf-url?key=' + encodeURIComponent(conteudo.arquivo_url), { headers: this.getHeaders() }).subscribe({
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
  }

  baixarPdf(conteudo: Conteudo): void {
    if (!conteudo.arquivo_url) return;
    
    if (conteudo.arquivo_url.startsWith('/pdfs/')) {
      // PDF local
      const link = document.createElement('a');
      link.href = conteudo.arquivo_url;
      link.download = conteudo.titulo + '.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // PDF no R2 - buscar URL assinada
      this.http.get<{url: string}>('/api/pdf-url?key=' + encodeURIComponent(conteudo.arquivo_url), { headers: this.getHeaders() }).subscribe({
        next: (res) => {
          window.open(res.url, '_blank');
        },
        error: () => {
          alert('Erro ao baixar PDF');
        }
      });
    }
  }

  fecharPdf(): void {
    this.pdfAberto = false;
    this.pdfUrl = null;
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
