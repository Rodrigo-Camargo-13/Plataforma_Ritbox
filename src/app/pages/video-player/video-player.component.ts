import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AulasService, Aula } from '../../admin/services/aulas.service';
import { AlunasService } from '../../admin/services/alunas.service';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.scss']
})
export class VideoPlayerComponent implements OnInit {
  video: Aula | null = null;
  videosRelacionados: Aula[] = [];
  proximosTreinos: Aula[] = [];
  loading = true;
  userEmail = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly aulasService: AulasService,
    private readonly alunasService: AlunasService,
    private readonly sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const usuario = this.alunasService.getUsuarioLogado();
    this.userEmail = usuario?.email || '';
    
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.carregarVideo(id);
      }
    });
  }

  carregarVideo(id: number): void {
    this.loading = true;
    this.aulasService.getAulaPorId(id).subscribe({
      next: (aula) => {
        this.video = aula;
        this.carregarRelacionados(id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar vídeo:', err);
        this.router.navigate(['/videos']);
      }
    });
  }

  carregarRelacionados(idAtual: number): void {
    this.aulasService.getAulasAtivas().subscribe({
      next: (aulas) => {
        this.videosRelacionados = aulas.filter(a => a.id !== idAtual).slice(0, 4);
        this.proximosTreinos = aulas.filter(a => a.id !== idAtual).slice(0, 3);
      }
    });
  }

  getYouTubeSafeUrl(): SafeResourceUrl {
    if (this.video?.youtube_id) {
      const url = `https://www.youtube.com/embed/${this.video.youtube_id}?autoplay=1&rel=0`;
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }
    return '';
  }

  marcarConcluido(): void {
    // Implementar lógica de marcar como concluído
    console.log('Aula marcada como concluída');
  }

  trocarVideo(id: number): void {
    this.router.navigate(['/video', id]);
  }

  logout(): void {
    this.alunasService.logout();
    this.router.navigate(['/login']);
  }
}