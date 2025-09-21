import { inject } from '@angular/core'; // Injecta servicios sin utilizar un constructor ideal para los guards
import { CanActivateFn, Router } from '@angular/router';
import { LoginServices } from '../services/login/login';

export const authGuard: CanActivateFn = () => {
  const auth = inject(LoginServices)
  const router = inject(Router)

  if(auth.estaAutenticado()) return true

  router.navigate(['/login'])
  return false
};
