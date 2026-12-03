"use strict"

// all'avvio nascondo carrello e detailsContainer assegnado max-height:0
cartContainer.style.maxHeight = 0;
detailsContainer.style.maxHeight = 0;

/* Per visualizzarli assegnare */
// cartContainer.style.maxHeight = cartContainer.scrollHeight + "px"
// detailsContainer.style.maxHeight = detailsContainer.scrollHeight + "px"
/* da fare SOLO DOPO aver riempito dinamicamente il contenitore */

const detailsBody = document.getElementsByClassName("details-body")[0]
const detailsClose = document.getElementsByClassName("details-close")[0]


    /* ***** */


    // elenco degli articoli presenti nel carrello
let carrello = []
let articoli
let carrelloAperto = false

LoadData()
//console.log(articoli)
CaricaPreview()

detailsClose.addEventListener("click", function () {
    chiudiDettagli()
})
btnCarrello.addEventListener("click", apriCarrello)

function LoadData() {
    let aus = localStorage.getItem("data")
    if (!aus) {
        aus = data
    }
    articoli = JSON.parse(aus)
}


function CaricaPreview() {
    elencoArticoli.inneritHTML = ""
    let cont = 1
    for (const articolo of articoli) {
        let div1 = document.createElement("div")
        div1.id = "article-" + cont
        div1.classList.add("article")
        div1.addEventListener("click", function () {
            visualizzaDettagli(articolo.description)
        })
        elencoArticoli.append(div1)

        let img = document.createElement("img")
        img.classList.add("articleImage")
        img.title = "Aggiungi al carrello"
        img.src = `img/${articolo.src}`
        div1.append(img)

        let nome = document.createElement("div")
        nome.classList.add("articleName")
        nome.innerHTML = articolo.name
        div1.append(nome)
    }
}

function visualizzaDettagli(descrizione) {
    detailsBody.innerHTML = ""
    for (const articolo of articoli) {
        if (articolo.description == descrizione) {
            let divImg = document.createElement("div")
            divImg.classList.add("detail-img")
            detailsBody.append(divImg)

            let img = document.createElement("img")
            img.src = `img/${articolo.src}`
            divImg.append(img)

            let divInfo = document.createElement("div")
            divInfo.classList.add("detail-info")
            detailsBody.append(divInfo)

            let titolo = document.createElement("h4")
            titolo.classList.add("item-title")
            titolo.textContent = articolo.name
            divInfo.append(titolo)

            let paragrafo = document.createElement("p")
            paragrafo.textContent = articolo.description
            divInfo.append(paragrafo)

            paragrafo = document.createElement("p")
            paragrafo.textContent = `$ ${articolo.price}`
            divInfo.append(paragrafo)

            let btn = document.createElement("button")
            btn.id = "btnAdd"
            btn.textContent = "Aggiungi al carrello"
            btn.addEventListener("click", function () {
                aggiungiAlCarrello(articolo.name, articolo.price)
            })
            divInfo.append(btn)
        }
    }
    detailsContainer.style.maxHeight = detailsContainer.scrollHeight + "px"
}

function chiudiDettagli() {
    detailsContainer.style.maxHeight = 0;
}

function apriCarrello() {
    if (carrelloAperto == true) {
        cartContainer.style.maxHeight = 0;
        btnCarrello.innerHTML = "&#709 Apri Carrello"
        carrelloAperto = false
    }
    else {
        caricaTabella()
        btnCarrello.innerHTML = "&#708 Chiudi Carrello"
        cartContainer.style.maxHeight = cartContainer.scrollHeight + "px"
        carrelloAperto = true
    }
}

function aggiungiAlCarrello(nome, prezzo) {
    let ordine = {
        "name": nome,
        "price": prezzo,
        "qta": "1",
    }
    if(carrello.length == 0){
        carrello.push(ordine)
    }
    else{
        for (const element of carrello) {
            if (element.name != nome && element.price != prezzo) {
                carrello.push(ordine)
                return
            }else
            {
                element.qta++
                return
            }
        }
    }
}

function caricaTabella() {
    let tbody = cartContainer.querySelector("#cartContainer table tbody")
    tbody.innerHTML= ""
    for (const ordini of carrello){
        if (carrello.length != 0) {
            let riga = document.createElement("tr")
            tbody.append(riga)

            let colonna = document.createElement("td")
            colonna.textContent = ordini.name
            riga.append(colonna)

            colonna = document.createElement("td")
            colonna.textContent = ordini.price
            riga.append(colonna)

            colonna = document.createElement("td")
            colonna.textContent = ordini.qta
            riga.append(colonna)

            colonna = document.createElement("td")
            colonna.addEventListener("click", function(){
                rimuoviOrdine(ordini.name, ordini.price)
            })
            riga.append(colonna)

            let img = document.createElement("img")
            img.src = "img/_cestino.png"
            
            colonna.append(img)
        }
    }
}

function rimuoviOrdine(nome, prezzo){
    for (let i=0; i < carrello.length; i++) {
        if(carrello[i].name == nome && carrello[i].price == prezzo){
            alert("ordine elliminato")
            carrello.splice(i, 1)
        }
    }
}
