const API = "https://economia.awesomeapi.com.br/json";
export async function buscarCotacao(origem, destino){
    const response = await fetch(
        `${API}/last/${origem}-${destino}`
    );
    if(!response.ok)
        throw new Error("Erro ao buscar cotação");
    return response.json();
}
export async function buscarHistorico(origem,destino,dias){
    const response = await fetch(
        `${API}/daily/${origem}-${destino}/${dias}`
    );
    if(!response.ok)
        throw new Error("Erro ao buscar histórico");
    return response.json();
}