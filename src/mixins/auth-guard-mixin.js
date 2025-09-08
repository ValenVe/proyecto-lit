import { isAuthenticated } from '../state/auth.js';
import { Router } from '@vaadin/router';

export const AuthGuardMixin = (Base) =>
  class extends Base {
    connectedCallback() {
      super.connectedCallback?.();
      if (!isAuthenticated()) {
        Router.go('/login'); // ⟵ antes: router.navigate('/login')
      }
    }
  };
