import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AlunasService } from '../admin/services/alunas.service';

export const alunaGuard: CanActivateFn = (route, state) => {
  const alunasService = inject(AlunasService);
  const router = inject(Router);

  if (alunasService.isLoggedIn()) {
    return true;
  }

  // Salva a URL que a aluna tentou acessar
  const redirectUrl = state.url;
  
  // Redireciona para login com a URL de retorno
  router.navigate(['/login'], { 
    queryParams: { redirect: redirectUrl } 
  });
  
  return false;
};