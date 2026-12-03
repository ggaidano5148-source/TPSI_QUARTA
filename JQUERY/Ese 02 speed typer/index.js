"use strict"

const words = [
	"computer", "javascript", "scuola", "programmare", "coding", "veloce",
	"studio", "html", "bootstrap", "jquery", "sviluppo", "tecnologia",
	"gioco", "digitare", "mouse", "tastiera", "logica", "funzione",
	"schermo", "processore", "database", "internet", "algoritmo", "matrice",
	"variabile", "condizione", "ciclo", "evento", "risorsa", "memoria",
	"connessione", "password", "cloud", "server", "debug", "sintassi"
];

let punteggio = 0;
let tempo = 30;
let timer;



function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}
