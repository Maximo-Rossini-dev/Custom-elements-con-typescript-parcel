export function initFooterComponent() {
  class FooterComponent extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const footerEl = document.createElement("footer");
      const style = document.createElement("style");
      footerEl.classList.add("footer");
      style.textContent = `
                .footer{
                    background-color : pink;
                    width : 100%;
                    height : 230px
                }
            `;
      shadow.appendChild(style);
      shadow.appendChild(footerEl);
    }
  }
  customElements.define("footer-component", FooterComponent);
}
