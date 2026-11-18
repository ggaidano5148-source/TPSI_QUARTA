"use strict"

const lstIngredients = document.getElementById("lstIngredients")
const btnSalva = document.getElementById("btnSalva")
const optAlcoholic = document.getElementById("optAlcoholic")
const optNotAlcoholic = document.getElementById("optNotAlcoholic")
const txtId = document.getElementById("txtId")
const txtName = document.getElementById("txtName")

let cocktail
let ingredient
let alcolico
let aggiunto = false

LoadData()
caricaListBox()

btnSalva.addEventListener("click", function (){
    controllaInput()
    if(aggiunto == true)
        window.location.href = "./index.html"
})
btnAnnulla.addEventListener("click", function (){
    window.location.href = "./index.html"
})

optAlcoholic.addEventListener("change", function (){
    if(optNotAlcoholic.checked == true){
        optNotAlcoholic.checked = false
        alcolico = "Alcoholic"
    }
})
optNotAlcoholic.addEventListener("change", function (){
    if(optAlcoholic.checked == true){
        optAlcoholic.checked = false
        alcolico = "Non alcoholic"
    }
})

LoadData()
caricaListBox()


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
    lstIngredients.append(optVuota);

    const items = ingredient.ingredients
    items.sort((a, b) => a.strIngredient1.localeCompare(b.strIngredient1))
    for (let i = 0; i < items.length; i++) {
        let opt = document.createElement("option")
        opt.value = items[i].strIngredient1;
        opt.textContent = items[i].strIngredient1;
        lstIngredients.append(opt)
    }
    lstIngredients.selectedIndex = 0
}

function controllaInput(){
    let trovato = false
    const items = ingredient.ingredients
    for(const id of items){
        if(txtId.value == id.idDrink || txtId.value == ""){
            alert("errore: id non valido")
            trovato = true
            return
        }
    }
    if(trovato == false){
        cocktail.cocktails.push(Drink)
        localStorage.setItem("cocktails", JSON.stringify(cocktail))
        alert("Cocktail inserito correttamente")
        aggiunto = true
    }
}

let Drink = {
         "idDrink":txtId.value,
         "strDrink":txtName.value,
         "strDrinkAlternate":null,
         "strDrinkES":null,
         "strDrinkDE":null,
         "strDrinkFR":null,
         "strDrinkZH-HANS":null,
         "strDrinkZH-HANT":null,
         "strTags":null,
         "strVideo":null,
         "strCategory":"Cocktail",
         "strIBA":null,
         "strAlcoholic":alcolico,
         "strGlass":"Old-fashioned glass",
         "strInstructions":"Rub the rim of an old fashioned glass with lemon, and dip repeatedly into granulated sugar until it has a good frosted rim. Shake a jigger of Amaretto with the juice of 1/2 a lemon. Strain into glass and add ice. Garnish with a Marachino Cherry.",
         "strInstructionsES":null,
         "strInstructionsDE":"Reiben Sie den Rand eines old fashioned Glases mit Zitrone ein und tauchen Sie es wiederholt in Kristallzucker, bis es einen guten gefrosteten Rand hat. Einen Jigger Amaretto mit dem Saft von 1/2 Zitrone schütteln. In ein Glas abseihen und Eis hinzufügen. Mit einer Marachinokirsche garnieren.",
         "strInstructionsFR":null,
         "strInstructionsZH-HANS":null,
         "strInstructionsZH-HANT":null,
         "strDrinkThumb":"cocktail.jpg",
         "strIngredient1":lstIngredients.value,
         "strIngredient2":null,
         "strIngredient3":null,
         "strIngredient4":null,
         "strIngredient5":null,
         "strIngredient6":null,
         "strIngredient7":null,
         "strIngredient8":null,
         "strIngredient9":null,
         "strIngredient10":null,
         "strIngredient11":null,
         "strIngredient12":null,
         "strIngredient13":null,
         "strIngredient14":null,
         "strIngredient15":null,
         "strMeasure1":"1 jigger ",
         "strMeasure2":"Juice of 1/2 ",
         "strMeasure3":null,
         "strMeasure4":null,
         "strMeasure5":null,
         "strMeasure6":null,
         "strMeasure7":null,
         "strMeasure8":null,
         "strMeasure9":null,
         "strMeasure10":null,
         "strMeasure11":null,
         "strMeasure12":null,
         "strMeasure13":null,
         "strMeasure14":null,
         "strMeasure15":null,
         "strCreativeCommonsConfirmed":"No",
         "dateModified":"2016-08-31 19:49:32"
      }
