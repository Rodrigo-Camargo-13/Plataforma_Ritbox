import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AulasService } from '../../admin/services/aulas.service';
import { Aula } from '../../admin/models/aula.model';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.scss']
})
export class VideoPlayerComponent implements OnInit {
  userEmail: string = '';
  video: Aula | null = null;
  proximosTreinos: Aula[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly sanitizer: DomSanitizer,
    private readonly aulasService: AulasService
  ) {}

  ngOnInit() {
    this.userEmail = localStorage.getItem('ritbox_user_email') || 'usuario@email.com';
    
    this.route.params.subscribe(params => {
      const videoId = params['id'];
      this.carregarVideo(videoId);
    });
  }

  carregarVideo(id: string) {
    // Busca o vídeo pelo ID no serviço
    const aulaEncontrada = this.aulasService.getAulaPorId(id);
    
    if (aulaEncontrada) {
      this.video = aulaEncontrada;
      
      // Carrega sugestões de próximos treinos (aulas ativas, excluindo a atual)
      this.proximosTreinos = this.aulasService.getAulasAtivas()
        .filter(v => v.id !== id)
        .slice(0, 3);
    } else {
      // Vídeo não encontrado, volta para lista
      this.router.navigate(['/meus-treinos']);
    }
  }

  getYouTubeSafeUrl(): SafeResourceUrl {
    if (!this.video) {
      return '';
    }
    
    const url = `https://www.youtube.com/embed/${this.video.youtubeId}?autoplay=1&rel=0&modestbranding=1`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  trocarVideo(id: string) {
    this.router.navigate(['/video-player', id]).then(() => {
      window.scrollTo(0, 0);
    });
  }

  marcarConcluido() {
    alert('Parabéns! Treino concluído! 🎉\n\nSeu progresso foi salvo.');
  }

  logout() {
    localStorage.removeItem('ritbox_user_token');
    localStorage.removeItem('ritbox_user_email');
    this.router.navigate(['/']);
  }
}