export function initOutlinedButtonComponent() {
  class ButtonOutlined extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const buttonEl = document.createElement("button");
      const style = document.createElement("style");
      buttonEl.textContent = this.textContent;
      buttonEl.classList.add("button");
      style.textContent = `
        .button{
            background-color: transparent;
            border: 2px solid black;
            font-size: 22px;
            width : 100%;
            padding : 8px;
            border-radius :4px;
        }
      `;
      shadow.appendChild(style);
      shadow.appendChild(buttonEl);
    }
  }
  customElements.define("button-outlined-component", ButtonOutlined);
}
