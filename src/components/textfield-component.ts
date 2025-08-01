export function initTextFieldComponent() {
  class TextFieldComponent extends HTMLElement {
    constructor() {
      super();
      this.render();
    }
    render() {
      const shadow = this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      const div = document.createElement("div");
      const labelEl = document.createElement("label");
      const labelText = this.getAttribute("label");
      labelEl.textContent = labelText;
      const inputEl = document.createElement("input");
      div.appendChild(labelEl);
      div.appendChild(inputEl);
      div.classList.add("container");
      labelEl.classList.add("label");
      inputEl.classList.add("input");
      style.textContent = `
        .container{
        display : flex;
        flex-direction :column;
        justify-content : center;
        width : 300px
        }
        @media(min-width:960px){
          .container{
            width:450px;
          }
        }
        .label{
          margin-bottom :8px;
        }
        .input{
        padding :8px;
        border : solid 2px;
        border-radius : 4px;
        }
      `;
      shadow.appendChild(style);
      shadow.appendChild(div);
    }
  }
  customElements.define("text-field-component", TextFieldComponent);
}
