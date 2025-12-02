import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const videosGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Verifica se usuário está logado
  const token = localStorage.getItem('ritbox_user_token');
  
  if (token) {
    // LOGADO -> vai para meus-treinos
    router.navigate(['/meus-treinos']);
    return false;
  } else {
    // NÃO LOGADO -> vai para demo
    router.navigate(['/demo']);
    return false;
  }
};