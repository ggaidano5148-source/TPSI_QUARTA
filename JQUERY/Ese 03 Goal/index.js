"use strict"

let calciatore = $("#calciatore");
let palla = $("#palla");

let btnEntra=$("#btnEntra")
let btnEsci = $("#btnEsci")
let btnVisualizzaPalla = $("#btnVisualizzaPalla")
let btnNascondiPalla = $("#btnNascondiPalla")
let btnTira = $("#btnTira")

calciatore.hide()
palla.hide()
btnEsci.hide()
btnNascondiPalla.hide()
btnTira.hide()
btnEntra.on("click", function(){
    $(this).hide()
    calciatore.show(2000, function(){
        btnEsci.show()
        check_tira()
    })
})

btnEsci.on("click", function(){
    btnEsci.hide()
    calciatore.hide(2000, function(){
        btnEntra.show()
    })
    btnTira.hide()
    check_tira()
})
	
btnVisualizzaPalla.on("click", function(){
    btnVisualizzaPalla.hide()
    palla.fadeIn(2000, function(){
        btnNascondiPalla.show()
        check_tira()
    })
})

btnNascondiPalla.on("click", function(){
    btnNascondiPalla.hide()
    palla.
    check_tira()
})
	

//funzioni
function iniziallizza(){

}

function check_tira(){
    if(calciatore.css("display") != "none" && palla.css("display") != "none"){
        btnTira.show()
    }
    else
}
