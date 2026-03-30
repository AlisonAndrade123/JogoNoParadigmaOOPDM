import { Jogador } from "./src/logica/Jogador";
import { Jogo } from "./src/logica/Jogo";

const j1 = new Jogador("Você");
const j2 = new Jogador("CPU");
const jogo = new Jogo(j1, j2);

const partida = jogo.iniciaPartida();
partida.joga(0, 0); 
console.log("Tabuleiro após a jogada:", partida.getTabuleiro());