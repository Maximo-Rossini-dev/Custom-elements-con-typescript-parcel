export function initHeaderComp() {
  class HeaderComp extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      var shadow = this.attachShadow({ mode: "open" });
      var style = document.createElement("style");
      const headerEl = document.createElement("header");
      headerEl.classList.add("header");
      style.textContent = `
        .header{
        background-color : red;
        height : 60px
        }
        @media(min-width:960px){
        .header{
            height : 80px
        }
        }
      `;
      shadow.appendChild(style);
      shadow.appendChild(headerEl);
    }
  }
  customElements.define("header-element", HeaderComp);
}
