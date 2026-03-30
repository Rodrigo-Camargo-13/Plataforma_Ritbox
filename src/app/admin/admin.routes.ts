import { Routes } from '@angular/router';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { NovaAulaComponent } from './pages/nova-aula/nova-aula.component';
import { EditarAulaComponent } from './pages/editar-aula/editar-aula.component';
import { GerenciarAulasComponent } from './pages/gerenciar-aulas/gerenciar-aulas.component';
import { GerenciarAlunasComponent } from './pages/gerenciar-alunas/gerenciar-alunas.component';
import { GerenciarPlanosComponent } from './pages/gerenciar-planos/gerenciar-planos.component';
import { adminGuard } from './guards/admin.guard';
import { CapasComponent } from './capas/capas.component';

export const ADMIN_ROUTES: Routes = [
  { path: 'login', component: AdminLoginComponent },
  { path: 'dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'aulas', component: GerenciarAulasComponent, canActivate: [adminGuard] },
  { path: 'alunas', component: GerenciarAlunasComponent, canActivate: [adminGuard] },
  { path: 'planos', component: GerenciarPlanosComponent, canActivate: [adminGuard] },
  { path: 'nova-aula', component: NovaAulaComponent, canActivate: [adminGuard] },
  { path: 'editar-aula/:id', component: EditarAulaComponent, canActivate: [adminGuard] },
  { path: 'capas', component: CapasComponent, canActivate: [adminGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
