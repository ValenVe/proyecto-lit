import { LitElement, html } from 'lit';
import { login } from '../state/auth.js';
import { Router } from '@vaadin/router'; // ⟵ importar Router

export class LoginPage extends LitElement {
  static properties = { error: { type: String } };
  constructor() { super(); this.error = ''; }

  #onSuccess = (e) => {
    login({ username: e.detail.username });
    Router.go('/home'); // ⟵ antes: router.navigate('/home')
  };

  #onError = (e) => { this.error = e.detail?.message || 'Error de autenticación'; };

  render() {
    return html`
      ${this.error ? html`<alert-component type="error" .message=${this.error}></alert-component>` : ''}
      <login-component
        @login-success=${this.#onSuccess}
        @login-error=${this.#onError}
      ></login-component>
    `;
  }
}
customElements.define('login-page', LoginPage);
