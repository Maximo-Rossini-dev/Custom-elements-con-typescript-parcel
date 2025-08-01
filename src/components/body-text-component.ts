export function initBodyTextComponent() {
  class BodyTextComponent extends HTMLElement {
    constructor() {
      super();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      const textEl = document.createElement("p");
      textEl.textContent = this.textContent;
      textEl.classList.add("text");
      style.textContent = `
            .text{
                font-size:18px;
                font-weight:400;
            }
        `;
      shadow.appendChild(style);
      shadow.appendChild(textEl);
    }
  }
  customElements.define("body-text-component", BodyTextComponent);
}
