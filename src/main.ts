import "./index.css";
import { montarApp } from "./ui/app";

const raiz = document.getElementById("app");
if (raiz) {
  // Pequena espera para o estado carregando ser percebido e testado,
  // sem travar quem tem pressa: 350 ms e a ata abre.
  window.setTimeout(() => montarApp(raiz), 350);
}
