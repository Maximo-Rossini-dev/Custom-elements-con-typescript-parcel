import { initHeaderComp } from "./components/header-component";
import { initTitleComponent } from "./components/title-component";
import { initLargeTextComponent } from "./components/large-text-component";
import { initSubtitleComponent } from "./components/subtitle-component";
import { initBodyTextComponent } from "./components/body-text-component";
import { initTextFieldComponent } from "./components/textfield-component";
import { initOutlinedButtonComponent } from "./components/button-outlined-component";
import { initButtonComponent } from "./components/button-component";
import { initFooterComponent } from "./components/footer-component";

function main() {
  const headerContainerEl = document.querySelector(".header_container");
  initHeaderComp();
  initTitleComponent();
  initLargeTextComponent();
  initSubtitleComponent();
  initBodyTextComponent();
  initTextFieldComponent();
  initOutlinedButtonComponent();
  initButtonComponent();
  initFooterComponent();
}
main();
