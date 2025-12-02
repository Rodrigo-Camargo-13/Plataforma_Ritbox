import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AulasService } from '../../admin/services/aulas.service';
import { Aula } from '../../admin/models/aula.model';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent implements OnInit {
  userEmail: string = '';
  filtroAtivo: string = 'todos';
  
  videos: Aula[] = [];
  videosFiltrados: Aula[] = [];

  constructor(
    private readonly router: Router,
    private readonly aulasService: AulasService
  ) {}

  ngOnInit() {
    this.userEmail = localStorage.getItem('ritbox_user_email') || 'usuario@email.com';
    this.carregarAulas();
  }

  carregarAulas(): void {
    // Pega apenas aulas ATIVAS do serviço
    this.videos = this.aulasService.getAulasAtivas();
    this.videosFiltrados = [...this.videos];
  }

  filtrar(nivel: string) {
    this.filtroAtivo = nivel;
    
    if (nivel === 'todos') {
      this.videosFiltrados = [...this.videos];
    } else {
      this.videosFiltrados = this.videos.filter(
        video => video.nivel.toLowerCase() === nivel.toLowerCase()
      );
    }
  }

  abrirVideo(id: string) {
    this.router.navigate(['/video-player', id]);
  }

  logout() {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    this.router.navigate(['/']);
  }
}