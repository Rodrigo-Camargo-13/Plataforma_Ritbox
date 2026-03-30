import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl, SafeUrl } from '@angular/platform-browser';
import { AulasService, Aula } from '../../admin/services/aulas.service';
import { AlunasService } from '../../admin/services/alunas.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.scss']
})
export class VideoPlayerComponent implements OnInit {
  video: Aula | null = null;
  videoUrl: string = '';
  videosRelacionados: Aula[] = [];
  proximosTreinos: Aula[] = [];
  loading = true;
  erro = '';
  userEmail = '';
  aulaConcluida = false;
  processandoConclusao = false;
  voltarTexto = 'Voltar aos Meus Cursos';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly aulasService: AulasService,
    private readonly alunasService: AlunasService,
    private readonly sanitizer: DomSanitizer,
    private readonly http: HttpClient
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
    this.erro = '';

    this.aulasService.assistirAula(id).subscribe({
      next: (response) => {
        this.video = response.aula;
        this.videoUrl = response.aula.video_url || '';
        this.definirTextoVoltar();
        this.carregarProximosTreinos(id);
        this.loading = false;
        this.verificarStatusConclusao();
      },
      error: (err) => {
        console.error('Erro ao carregar vídeo:', err);
        if (err.status === 403) {
          this.erro = 'Sua assinatura não está ativa. Renove para assistir.';
        } else {
          this.erro = 'Erro ao carregar vídeo.';
        }
        this.loading = false;
      }
    });
  }

  definirTextoVoltar(): void {
    if (!this.video) return;
    const programa = (this.video as any).programa;
    switch (programa) {
      case '30dias': this.voltarTexto = 'Voltar ao Treino 30 Dias'; break;
      case '21dias': this.voltarTexto = 'Voltar ao Treino 21 Dias'; break;
      case '5dias': this.voltarTexto = 'Voltar ao Treino 5 Dias'; break;
      case 'abdomen': this.voltarTexto = 'Voltar ao Treino Abdômen'; break;
      case 'treino_academia': this.voltarTexto = 'Voltar aos Treinos Academia'; break;
      case 'aula_vivo': this.voltarTexto = 'Voltar às Aulas ao Vivo'; break;
      case 'cardapio': this.voltarTexto = 'Voltar ao Cardápio Fit'; break;
      case 'campanha': this.voltarTexto = 'Voltar à Campanha'; break;
      default: this.voltarTexto = 'Voltar aos Meus Cursos';
    }
  }

  voltar(): void {
    if (!this.video) { this.router.navigate(['/hub']); return; }
    const programa = (this.video as any).programa;
    switch (programa) {
      case '30dias': this.router.navigate(['/programas'], { queryParams: { programa: '30dias' } }); break;
      case '21dias': this.router.navigate(['/programas'], { queryParams: { programa: '21dias' } }); break;
      case '5dias': this.router.navigate(['/programas'], { queryParams: { programa: '5dias' } }); break;
      case 'abdomen': this.router.navigate(['/treino-abdomen']); break;
      case 'treino_academia': this.router.navigate(['/treino-academia']); break;
      case 'aula_vivo': this.router.navigate(['/aula-vivo']); break;
      case 'cardapio': this.router.navigate(['/cardapio']); break;
      case 'campanha': this.router.navigate(['/campanha']); break;
      default: this.router.navigate(['/hub']);
    }
  }

  carregarProximosTreinos(idAtual: number): void {
    this.aulasService.getAulasAtivas().subscribe({
      next: (aulas) => {
        const videoAtual = this.video as any;
        const programa = videoAtual?.programa;
        const semanaAtual = videoAtual?.semana || 1;
        const diaAtual = videoAtual?.dia_semana || '';

        // Filtrar apenas do mesmo programa
        let mesmoProgramas = aulas.filter(a => 
          (a as any).programa === programa && a.id !== idAtual
        );

        // Ordenar por semana e dia
        const diasOrdem: {[key: string]: number} = { 'seg': 1, 'ter': 2, 'qua': 3, 'qui': 4, 'sex': 5, 'sab': 6, 'dom': 7 };
        
        mesmoProgramas.sort((a: any, b: any) => {
          const semanaA = a.semana || 1;
          const semanaB = b.semana || 1;
          const diaA = diasOrdem[a.dia_semana] || 0;
          const diaB = diasOrdem[b.dia_semana] || 0;
          
          if (semanaA !== semanaB) return semanaA - semanaB;
          return diaA - diaB;
        });

        // Encontrar índice do vídeo atual na sequência
        const diaAtualOrdem = diasOrdem[diaAtual] || 0;
        
        // Pegar os próximos na sequência
        const proximos = mesmoProgramas.filter((a: any) => {
          const semanaA = a.semana || 1;
          const diaA = diasOrdem[a.dia_semana] || 0;
          
          // Próximos são: mesma semana com dia maior, ou semanas posteriores
          if (semanaA > semanaAtual) return true;
          if (semanaA === semanaAtual && diaA > diaAtualOrdem) return true;
          return false;
        });

        // Se não tiver próximos, pegar os primeiros (ciclo)
        if (proximos.length < 3) {
          const primeiros = mesmoProgramas.filter((a: any) => {
            const semanaA = a.semana || 1;
            const diaA = diasOrdem[a.dia_semana] || 0;
            if (semanaA < semanaAtual) return true;
            if (semanaA === semanaAtual && diaA < diaAtualOrdem) return true;
            return false;
          });
          this.proximosTreinos = [...proximos, ...primeiros].slice(0, 3);
        } else {
          this.proximosTreinos = proximos.slice(0, 3);
        }

        // Se ainda não tiver treinos, usar qualquer um do mesmo programa
        if (this.proximosTreinos.length === 0) {
          this.proximosTreinos = mesmoProgramas.slice(0, 3);
        }
      }
    });
  }

  isYouTube(): boolean {
    return !!(this.video?.youtube_id && !this.video?.video_r2_key);
  }

  isR2(): boolean {
    return !!(this.video?.video_r2_key && this.videoUrl);
  }

  getYouTubeSafeUrl(): SafeResourceUrl {
    if (this.video?.youtube_id) {
      const url = 'https://www.youtube.com/embed/' + this.video.youtube_id + '?autoplay=1&rel=0';
      return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }
    return '';
  }

  getR2SafeUrl(): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(this.videoUrl);
  }

  marcarConcluido(): void {
    if (!this.video || this.processandoConclusao) return;
    this.processandoConclusao = true;
    const token = localStorage.getItem('ritbox_user_token');
    const headers = new HttpHeaders({ 'Authorization': 'Bearer ' + token });
    this.http.post<{success: boolean; concluido: boolean; message: string}>(
      '/api/aulas/' + this.video.id + '/concluir', {}, { headers }
    ).subscribe({
      next: (res) => {
        this.aulaConcluida = res.concluido;
        this.processandoConclusao = false;
      },
      error: () => {
        this.processandoConclusao = false;
        alert('Erro ao marcar aula');
      }
    });
  }

  verificarStatusConclusao(): void {
    if (!this.video) return;
    const token = localStorage.getItem('ritbox_user_token');
    const headers = new HttpHeaders({ 'Authorization': 'Bearer ' + token });
    this.http.get<{concluido: boolean}>('/api/aulas/' + this.video.id + '/status', { headers }).subscribe({
      next: (res) => this.aulaConcluida = res.concluido,
      error: () => {}
    });
  }

  trocarVideo(id: number): void {
    this.router.navigate(['/video-player', id]);
  }

  logout(): void {
    this.alunasService.logout();
    this.router.navigate(['/login']);
  }
}
