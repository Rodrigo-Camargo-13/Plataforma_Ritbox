import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Verifica se o usuário está logado
  // Por enquanto vamos verificar se existe um token no localStorage
  const isLoggedIn = localStorage.getItem('ritbox_user_token') !== null;
  
  if (isLoggedIn) {
    return true;
  }
  
  // Se não estiver logado, redireciona para login
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};