import { LitElement, html, css } from 'lit';

export class AlertComponent extends LitElement {
  static properties = { type: { type: String }, message: { type: String } };
  static styles = css`
    :host { display:block; margin: 8px 0; }
    .alert { padding: 12px 14px; border-radius: 8px; }
    .error { background:#ffecec; color:#a40000; border:1px solid #f2b6b6; }
    .success { background:#e9ffec; color:#0d6b2d; border:1px solid #b7e3c3; }
  `;
  render() {
    return html`<div class="alert ${this.type || 'error'}">${this.message}</div>`;
  }
}
customElements.define('alert-component', AlertComponent);
