import { LitElement, html, css } from 'lit';
import '@dile/ui/components/nav/nav.js'; // nav de Dile
import { logout, currentUser } from '../state/auth.js';
import { Router } from '@vaadin/router'; // 👈 importante

export class AuthLayout extends LitElement {
  static styles = css`
    :host { display:block; min-height:100vh; }
    header { position: sticky; top: 0; }
    main { padding: 20px; max-width: 960px; margin: 0 auto; }
    footer { padding: 16px; text-align: center; border-top: 1px solid #eee; }
    button { cursor: pointer; }
  `;

  #onLogout = () => {
    logout();
    Router.go('/login'); // redirección correcta
  };

  render() {
    const user = currentUser();
    return html`
      <header>
        <dile-nav>
          <strong slot="title">Mi App</strong>
          <div slot="actions">
            <span style="margin-right:12px;">${user?.username ?? ''}</span>
            <button @click=${this.#onLogout}>Cerrar sesión</button>
          </div>
        </dile-nav>
      </header>
      <main><slot></slot></main>
      <footer>© ${new Date().getFullYear()}</footer>
    `;
  }
}
customElements.define('auth-layout', AuthLayout);

