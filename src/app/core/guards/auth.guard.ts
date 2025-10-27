import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard de Autenticación
 * Protege rutas que requieren que el usuario esté autenticado
 */
export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  //Verificar si el usuario está autenticado
  if(authService.isAuthenticated()){
    return true;
  }

  //Si no esta autenticado, redirigir al login
  console.warn('Acceso denegado. Redirigiendo al login...');
  return router.createUrlTree(['/login'])
};

/**
 * Guard para rutas públicas (login, register)
 * Redirige el feed si el usuario ya está autenticado
 */
export const publicGuard = () =>{
  const authService = inject(AuthService);
  const router = inject(Router);

  //Si el usuario ya está autenticado, redirigir al feed
  if(authService.isAuthenticated()){
    console.log('Usuario ya autenticado. Redirigiendo al feed...');
    return router.createUrlTree(['/feed']);
  }

  return true;
};
