import { LitElement, html, css } from 'lit';

export class LoginComponent extends LitElement {
  static styles = css`
    form { display:grid; gap: 12px; }
    label { display:grid; gap:6px; font-weight: 600; }
    input { padding:10px; border:1px solid #ccc; border-radius:8px; }
    button { padding:10px 14px; border:0; border-radius:8px; cursor:pointer; background:#0d6efd; color:white; }
  `;
  #onSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = String(fd.get('username') || '').trim();
    const password = String(fd.get('password') || '').trim();

    // Demo: credenciales válidas "user" / "pass"
    if (username === 'user' && password === 'pass') {
      this.dispatchEvent(new CustomEvent('login-success', { detail: { username }, bubbles: true, composed: true }));
    } else {
      this.dispatchEvent(new CustomEvent('login-error', { detail: { message: 'Credenciales inválidas' }, bubbles: true, composed: true }));
    }
  };
  render() {
    return html`
      <form @submit=${this.#onSubmit}>
        <label>Usuario <input name="username" autocomplete="username" required /></label>
        <label>Contraseña <input type="password" name="password" autocomplete="current-password" required /></label>
        <button type="submit">Ingresar</button>
      </form>
    `;
  }
}
customElements.define('login-component', LoginComponent);
