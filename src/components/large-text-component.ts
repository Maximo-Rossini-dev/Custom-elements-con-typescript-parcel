export function initLargeTextComponent() {
  class LargeTextComponent extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      const textEl = document.createElement("p");
      textEl.textContent = this.textContent;
      textEl.classList.add("large-text");
      style.textContent = `
            .large-text {
                font-size : 24px;
                font-weight : 500;
            }
        `;
      shadow.appendChild(style);
      shadow.appendChild(textEl);
    }
  }
  customElements.define("large-text-component", LargeTextComponent);
}
