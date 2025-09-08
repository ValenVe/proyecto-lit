import { LitElement, html, css } from 'lit';

export class PublicLayout extends LitElement {
  static styles = css`
    :host { display:block; min-height:100dvh; }
    main { max-width: 420px; margin: 10vh auto; padding: 24px; border: 1px solid #ddd; border-radius: 12px; }
    h1 { margin: 0 0 12px; font-size: 1.4rem; }
  `;
  render() {
    return html`
      <main>
        <h1>Ingresá</h1>
        <slot></slot>
      </main>
    `;
  }
}
customElements.define('public-layout', PublicLayout);
