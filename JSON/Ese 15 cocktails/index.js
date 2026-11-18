"use strict";

let headers = ["", "id", "name", "alcohlic", "main ingredient", ""]
let headersWidth = [60, 40, 60, 70, 70, 40]

let cocktail
let ingredient

const optAlcolico = document.getElementById("optAlcoholic")
const optNonAlcolico = document.getElementById("optNonAlcoholic")
const optTutti = document.getElementById("optTutti")
const lstIngredienti = document.getElementById("lstIngredienti")
const table = document.getElementsByTagName("table")[0];
const details = document.getElementById("dettagli")
const titolo = document.getElementsByClassName("title")[0]

let tbody;
let button = titolo.children[1]

//eventi
optTutti.addEventListener("change", function () {
    caricaTabella("tutti")
})
optAlcolico.addEventListener("change", function () {
    caricaTabella("alcolici")
})
optNonAlcolico.addEventListener("change", function () {
    caricaTabella("nonAlcolici")
})

lstIngredienti.addEventListener("change", function () {
    caricaTabella("tutti", lstIngredienti.value)
})

button.addEventListener("click", function (){
    window.location.href = "./inserisci.html"
})




LoadData()
//console.log(cocktail)
//console.log(ingredient)
caricaListBox()
caricaTabella("tutti")

function LoadData() {
    let aus = localStorage.getItem("cocktails")
    if (!aus) {
        aus = cocktails
    }
    cocktail = JSON.parse(aus)
    aus = localStorage.getItem("ingredients")
    if (!aus) {
        aus = ingredients
    }
    ingredient = JSON.parse(aus)
}

function caricaListBox() {
    let optVuota = document.createElement("option");
    optVuota.value = "";
    optVuota.textContent = "";
    lstIngredienti.append(optVuota);

    const items = ingredient.ingredients
    items.sort((a, b) => a.strIngredient1.localeCompare(b.strIngredient1))
    for (let i = 0; i < items.length; i++) {
        let opt = document.createElement("option")
        opt.value = items[i].strIngredient1;
        opt.textContent = items[i].strIngredient1;
        lstIngredienti.append(opt)
    }
    lstIngredienti.selectedIndex = 0
}

function caricaTabella(type, ingredientName) {
    table.innerHTML = ""
    let tr = document.createElement("tr")
    table.append(tr)
    for (let i = 0; i < headers.length; i++) {
        let td = document.createElement("td")
        td.textContent = headers[i]
        td.style.width = headersWidth[i] + "px"
        tr.append(td)
    }
    if (!ingredientName) {
        switch (type) {
            case "tutti":
                caricaDrinkAlcol("")
                break;
            case "alcolici":
                caricaDrinkAlcol("Alcoholic")
                break;
            case "nonAlcolici":
                caricaDrinkAlcol("Non alcoholic")
                break;
        }
    } else {
        caricaDrinkPerMain(ingredientName)
    }

    function dettagliCocktail(id) {
        for (const item of cocktail.drinks) {
            if (item.idDrink == id) {
                details.innerHTML = ""
                console.log("ciao")
            }
        }
    }
}

function caricaDrinkAlcol(type, ingrediente) {
    const items = cocktail.drinks
    for (let i = 0; i < items.length; i++) {
        if ((!type || items[i].strAlcoholic.toLowerCase() === type.toLowerCase()) &&
            (!ingrediente || items[i].strIngredient1 === ingrediente)) {
            let tr = document.createElement("tr")
            table.append(tr)
            let td = document.createElement("td")
            let img = document.createElement("img")
            img.src = items[i].strDrinkThumb
            img.alt = items[i].strDrink
            td.append(img)
            td.style.width = headersWidth[0] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].idDrink
            td.style.width = headersWidth[1] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strDrink
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strAlcoholic
            td.style.width = headersWidth[2] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strIngredient1
            td.style.width = headersWidth[3] + "px"
            tr.append(td)
            td = document.createElement("td")
            let button = document.createElement("button")
            button.href = "#"
            button.textContent = "Dettagli"
            button.addEventListener("click", function () {
                dettagliCocktail(items[i].idDrink)
            })
            td.append(button)
            tr.append(td)
        }
    }
}

function caricaDrinkPerMain(ingrediente) {
    const items = cocktail.drinks
    for (let i = 0; i < items.length; i++) {
        if (ingrediente != "" && items[i].strIngredient1 == ingrediente) {
            let tr = document.createElement("tr")
            table.append(tr)
            let td = document.createElement("td")
            let img = document.createElement("img")
            img.src = items[i].strDrinkThumb
            img.alt = items[i].strDrink
            td.append(img)
            td.style.width = headersWidth[0] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].idDrink
            td.style.width = headersWidth[1] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strDrink
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strAlcoholic
            td.style.width = headersWidth[2] + "px"
            tr.append(td)
            td = document.createElement("td")
            td.textContent = items[i].strIngredient1
            td.style.width = headersWidth[3] + "px"
            tr.append(td)
            td = document.createElement("td")
            let button = document.createElement("button")
            button.textContent = "Dettagli"
            button.addEventListener("click", function () {
                dettagliCocktail(items[i].idDrink)
            })
            td.append(button)
            tr.append(td)
        }
    }
}

function dettagliCocktail(id) {
    for (const item of cocktail.drinks) {
        if (item.idDrink == id) {
            details.innerHTML = ""
            let titolo = document.createElement("h3")
            titolo.textContent = item.strDrink
            details.append(titolo)
            let ingredienti = document.createElement("p")
            ingredienti.textContent = "Ingredienti:"
            for(let i = 1; i <= 15; i++){
                if(item["strIngredient" + i] != null)
                ingredienti.textContent += item["strIngredient" + i] + " - "
            }
            details.append(ingredienti)
            let img = document.createElement("img")
            img.src = item.strDrinkThumb
            img.style.width = "140px"
            details.append(img)
        }
    }
}
