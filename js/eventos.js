import { ui } from "./ui.js";
import { atualizarAplicacao } from "./main.js";

export function registrarEventos() {

    ui.valor.addEventListener("input", atualizarAplicacao);
    ui.origem.addEventListener("change", atualizarAplicacao);
    ui.destino.addEventListener("change", atualizarAplicacao);
    document
        .querySelector("#btnConverter")
        .addEventListener("click", atualizarAplicacao);
}