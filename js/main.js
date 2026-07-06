import { converter } from "./conversor.js";
import { buscarHistorico } from "./api.js";
import { desenharGrafico } from "./grafico.js";
import { registrarEventos } from "./eventos.js";
import * as tela from "./ui.js";

const dias = 15;

export async function atualizarAplicacao() {

    try {

        tela.mostrarLoading();
        const valor = Number(tela.ui.valor.value);
        const origem = tela.ui.origem.value;
        const destino = tela.ui.destino.value;
        const convertido = await converter(origem, destino, valor);
        tela.atualizarResultado(convertido);
        const historico = await buscarHistorico(origem, destino, dias);
        console.log(historico);
        const labels = historico
            .map(item => {
                const data = new Date(Number(item.timestamp) * 1000);
                return data.toLocaleDateString("pt-BR");
            })
            .reverse();

        const valores = historico
            .map(item => Number(item.bid))
            .reverse();

        desenharGrafico(
            tela.ui.canvas,
            labels,
            valores,
            `${origem}/${destino}`
        );

        tela.atualizarEstatisticas(valores);

    } catch (erro) {
        console.error(erro);
        alert(erro.message);
    } finally {
        tela.esconderLoading();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    registrarEventos();
    atualizarAplicacao();
});