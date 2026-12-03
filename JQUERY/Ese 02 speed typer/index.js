"use strict"

const words = [
	"computer", "javascript", "scuola", "programmare", "coding", "veloce",
	"studio", "html", "bootstrap", "jquery", "sviluppo", "tecnologia",
	"gioco", "digitare", "mouse", "tastiera", "logica", "funzione",
	"schermo", "processore", "database", "internet", "algoritmo", "matrice",
	"variabile", "condizione", "ciclo", "evento", "risorsa", "memoria",
	"connessione", "password", "cloud", "server", "debug", "sintassi"
];

let indovinate = new set()

let punteggio;
let tempo;
let timer;

let startBtn = $("#startBtn")
let typingInput = $("#typingInput");
let wordDisplay = $("#wordDisplay")
let score = $("#score")

startBtn.on("click", function(){
	$(this).prop("disabled", true);
	typingInput.prop("disabled", false)
	wordDisplay.text(words[random(0, words.length)])
	tempo = 30
	punteggio = 0
	timer = setInterval(() => {
		tempo--
		$("#time").text(tempo)
		if(tempo == 0){
			gameOver()
		}
	}, 1000)
})

function gameOver(){
	clearInterval(timer)
	startBtn.prop("disabled", false)
	typingInput.prop("disabled", true)
	typingInput.val("")
	wordDisplay.text("")
	typingInput.removeClass("wrong correct")
	alert("Game Over!")

}

typingInput.on("input", function(){
	let currentWord = wordDisplay.text()
	let typedWord = typingInput.val()
	console.log(currentWord, typedWord)
	if (currentWord.startsWith(typedWord))
	{
		typingInput.addClass("correct").removeClass("wrong")
		if(currentWord == typedWord){
			punteggio++
			score.text("punteggio = " + punteggio)
			typingInput.val("")
			typingInput.removeClass("wrong correct")
			indovinate.add(currentWord)
			generaParola()
		}
	}
	else{
		typingInput.addClass("wrong").removeClass("correct")

	}
})

function generaParola(){
	let parola = words[random(0, words.length)]
	wordDisplay.text(parola)

}
	


function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}
