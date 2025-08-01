export function initSubtitleComponent() {
  class SubtitleComponent extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const subtitleEl = document.createElement("h2");
      const style = document.createElement("style");
      subtitleEl.textContent = this.textContent;
      subtitleEl.classList.add("subtitle");
      style.textContent = `
                .subtitle{
                font-size  : 38px;
                font-weight : 700;
                }
            `;
      shadow.appendChild(style);
      shadow.appendChild(subtitleEl);
    }
  }
  customElements.define("subtitle-component", SubtitleComponent);
}
