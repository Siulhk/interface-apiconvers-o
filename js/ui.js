export const ui={
    valor:document.querySelector("#valorInput"),
    origem:document.querySelector("#moedaOrigem"),
    destino:document.querySelector("#moedaDestino"),
    resultado:document.querySelector("#resultadoDisplay"),
    loading:document.querySelector("#loading"),
    maximo:document.querySelector("#maxVal"),
    minimo:document.querySelector("#minVal"),
    tendencia:document.querySelector("#trendLabel"),
    canvas:document.querySelector("#grafico")
};
export function mostrarLoading(){
    ui.loading.style.display="flex";
}
export function esconderLoading(){
    ui.loading.style.display="none";
}
export function atualizarResultado(valor){
    ui.resultado.textContent=valor.toFixed(2);
}
export function atualizarEstatisticas(valores){
    const max = Math.max(...valores);
    const min = Math.min(...valores);
    ui.maximo.textContent = max.toFixed(4);
    ui.minimo.textContent = min.toFixed(4);
    const tendencia =
        valores[valores.length - 1] > valores[0]
            ? "Alta"
            : valores[valores.length - 1] < valores[0]
            ? "Baixa"
            : "Estável";
    ui.tendencia.textContent = tendencia;
}