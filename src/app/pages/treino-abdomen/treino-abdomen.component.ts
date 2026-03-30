import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Aula {
  id: number;
  titulo: string;
  descricao: string;
  thumbnail: string;
  duracao: string;
  nivel: string;
}

@Component({
  selector: 'app-treino-abdomen',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './treino-abdomen.component.html',
  styleUrls: ['./treino-abdomen.component.scss']
})
export class TreinoAbdomenComponent implements OnInit {
  aulas: Aula[] = [];
  loading = true;
  menuAberto = false;
  aulasConcluidas: number[] = [];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.carregarAulas();
    this.carregarConclusoes();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ritbox_user_token');
    return new HttpHeaders({ 'Authorization': 'Bearer ' + token });
  }

  carregarAulas(): void {
    this.http.get<Aula[]>('/api/aulas-abdomen', { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.aulas = data || [];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  carregarConclusoes(): void {
    this.http.get<{aulasConcluidas: number[]}>('/api/minhas-conclusoes', { headers: this.getHeaders() }).subscribe({
      next: (res) => this.aulasConcluidas = res.aulasConcluidas || [],
      error: () => {}
    });
  }

  isConcluida(id: number): boolean {
    return this.aulasConcluidas.includes(id);
  }

  abrirVideo(id: number): void {
    this.router.navigate(['/video-player', id]);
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
