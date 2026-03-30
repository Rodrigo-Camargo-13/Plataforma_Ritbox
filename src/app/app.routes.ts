import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { VideoDemoComponent } from './pages/video-demo/video-demo.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { ContatoComponent } from './pages/contato/contato.component';
import { VideosComponent } from './pages/videos/videos.component';
import { VideoPlayerComponent } from './pages/video-player/video-player.component';
import { RecuperarSenhaComponent } from './pages/recuperacao-senha/recuperar-senha.component';
import { ProgramasComponent } from './pages/programas/programas.component';
import { RedefinirSenhaComponent } from './pages/redefinir-senha/redefinir-senha.component';
import { TermosComponent } from './pages/termos/termos.component';
import { PrivacidadeComponent } from './pages/privacidade/privacidade.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { HubComponent } from './pages/hub/hub.component';
import { TreinoAbdomenComponent } from './pages/treino-abdomen/treino-abdomen.component';
import { CardapioComponent } from './pages/cardapio/cardapio.component';
import { TreinoAcademiaComponent } from './pages/treino-academia/treino-academia.component';
import { TreinoBimestralComponent } from './pages/treino-bimestral/treino-bimestral.component';
import { MentoriaComponent } from './pages/mentoria/mentoria.component';
import { AulaVivoComponent } from './pages/aula-vivo/aula-vivo.component';
import { CampanhaComponent } from './pages/campanha/campanha.component';
import { PlanosComponent } from './pages/planos/planos.component';
import { SobreComponent } from './pages/sobre/sobre.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'demo', component: VideoDemoComponent },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'contato', component: ContatoComponent },
  { path: 'planos', component: PlanosComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'recuperacao-senha', component: RecuperarSenhaComponent },
  { path: 'redefinir-senha', component: RedefinirSenhaComponent },
  { path: 'termos', component: TermosComponent },
  { path: 'privacidade', component: PrivacidadeComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'hub', component: HubComponent, canActivate: [authGuard] },
  { path: 'treino-abdomen', component: TreinoAbdomenComponent, canActivate: [authGuard] },
  { path: 'cardapio', component: CardapioComponent, canActivate: [authGuard] },
  { path: 'transformacoes', loadComponent: () => import('./pages/transformacoes/transformacoes.component').then(m => m.TransformacoesComponent) },      
  { path: 'treino-academia', component: TreinoAcademiaComponent, canActivate: [authGuard] },
  { path: 'treino-bimestral', component: TreinoBimestralComponent, canActivate: [authGuard] },
  { path: 'mentoria', component: MentoriaComponent, canActivate: [authGuard] },
  { path: 'aula-vivo', component: AulaVivoComponent, canActivate: [authGuard] },
  { path: 'campanha', component: CampanhaComponent, canActivate: [authGuard] },
  { path: 'meus-treinos', component: VideosComponent, canActivate: [authGuard] },
  { path: 'programas', component: ProgramasComponent, canActivate: [authGuard] },
  { path: 'video-player/:id', component: VideoPlayerComponent, canActivate: [authGuard] },
  { path: 'videos', redirectTo: 'demo', pathMatch: 'full' },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  { path: '**', redirectTo: '' }
];
