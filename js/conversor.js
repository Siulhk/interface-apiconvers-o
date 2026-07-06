import {buscarCotacao} from "./api.js";
export async function converter(origem,destino,valor){
    if(origem===destino)
        return 0;
    const dados=await buscarCotacao(origem,destino);
    const chave=origem+destino;
    return valor*Number(dados[chave].bid);
}