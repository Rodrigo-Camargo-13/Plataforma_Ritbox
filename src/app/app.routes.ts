import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { VideoDemoComponent } from './pages/video-demo/video-demo.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { ContatoComponent } from './pages/contato/contato.component';
import { VideosComponent } from './pages/videos/videos.component';
import { VideoPlayerComponent } from './pages/video-player/video-player.component';
import { RecuperarSenhaComponent } from './pages/recuperacao-senha/recuperar-senha.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // ===== PÚBLICAS =====
  { path: '', component: HomeComponent },
  { path: 'demo', component: VideoDemoComponent },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'contato', component: ContatoComponent },
  { path: 'recuperacao-senha', component: RecuperarSenhaComponent },
  
  // ===== PROTEGIDAS =====
  { path: 'meus-treinos', component: VideosComponent, canActivate: [authGuard] },
  { path: 'video-player/:id', component: VideoPlayerComponent, canActivate: [authGuard] },
  
  // ===== VIDEOS REDIRECT =====
  { path: 'videos', redirectTo: 'demo', pathMatch: 'full' },
  
  // ===== ADMIN (lazy load) =====
  { 
    path: 'admin', 
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES) 
  },
  
  // ===== FALLBACK =====
  { path: '**', redirectTo: '' }
];