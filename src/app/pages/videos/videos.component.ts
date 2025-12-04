import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AulasService, Aula } from '../../admin/services/aulas.service';
import { AlunasService } from '../../admin/services/alunas.service';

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
  filtroNivel = '';
  filtroAtivo = 'todos';
  userEmail = '';

  constructor(
    private readonly aulasService: AulasService,
    private readonly alunasService: AlunasService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarVideos();
    const usuario = this.alunasService.getUsuarioLogado();
    this.userEmail = usuario?.email || '';
  }

  carregarVideos(): void {
    this.aulasService.getAulasAtivas().subscribe({
      next: (aulas) => {
        this.videos = aulas;
        this.videosFiltrados = aulas;
      },
      error: (err) => console.error('Erro ao carregar vídeos:', err)
    });
  }

  filtrar(nivel?: string): void {
    if (nivel) {
      this.filtroAtivo = nivel;
      this.filtroNivel = nivel === 'todos' ? '' : nivel;
    }
    
    this.videosFiltrados = this.videos.filter(v => {
      const matchBusca = !this.termoBusca || 
        v.titulo.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
        v.descricao.toLowerCase().includes(this.termoBusca.toLowerCase());
      const matchNivel = !this.filtroNivel || v.nivel.toLowerCase() === this.filtroNivel.toLowerCase();
      return matchBusca && matchNivel;
    });
  }

  abrirVideo(id: number): void {
    this.router.navigate(['/video', id]);
  }

  logout(): void {
    this.alunasService.logout();
    this.router.navigate(['/login']);
  }
}