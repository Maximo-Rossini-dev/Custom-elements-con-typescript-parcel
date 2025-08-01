export function initTitleComponent() {
  class TitleComponent extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const titleEl = document.createElement("h1");
      titleEl.textContent = this.textContent;
      titleEl.classList.add("title");
      const style = document.createElement("style");
      style.textContent = `
        .title{
          font-size : 52px;
          font-weight : bold;
        }
      `;
      shadow.appendChild(style);
      shadow.appendChild(titleEl);
    }
  }
  customElements.define("title-component", TitleComponent);
}
