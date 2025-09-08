import { LitElement, html, css } from 'lit';
import { AuthGuardMixin } from '../mixins/auth-guard-mixin.js';

export class HomePage extends AuthGuardMixin(LitElement) {
  static styles = css`
    :host { display:block; }
    h2 { margin-top: 0; }
    .card { border: 1px solid #eee; border-radius: 12px; padding: 16px; }
  `;
  render() {
    return html`
      <section class="card">
        <h2>Home</h2>
        <p>Contenido protegido. Solo usuarios autenticados pueden ver esto.</p>
      </section>
    `;
  }
}
customElements.define('home-page', HomePage);
