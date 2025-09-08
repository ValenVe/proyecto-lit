import { Router } from '@vaadin/router';
import { isAuthenticated } from './state/auth.js';

export const router = new Router(document.querySelector('#outlet'));

router.setRoutes([
  { path: '/', redirect: '/login' },

  // Layout público con /login como hijo
  {
    path: '/login',
    component: 'public-layout',
    children: [{ path: '', component: 'login-page' }],
  },

  // Layout autenticado con /home protegido
  {
    path: '/home',
    component: 'auth-layout',
    action: (ctx, commands) => {
      if (!isAuthenticated()) {
        return commands.redirect('/login');
      }
    },
    children: [{ path: '', component: 'home-page' }],
  },

  { path: '(.*)', redirect: '/login' },
]);