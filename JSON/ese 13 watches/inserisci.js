"use strict";


let btnSalva = document.getElementById("btnSalva")
let btnAnnulla = document.getElementById("btnAnnulla")

let opts = document.getElementsByName("optGender");
let txtCode = document.getElementById("txtCode")
let txtPrice = document.getElementById("txtPrice")
let lstColor = document.getElementById("lstColor")

avvia();

function avvia() {
    btnAnnulla.addEventListener("click", function () {
        history.back();
    })

    btnSalva.addEventListener("click", btnSalvaClick);
}

function btnSalvaClick() {
    let orologiJson;
    if (txtCode.value.trim() == "" || txtPrice.value.trim() == "") {
        alert("Compila tutti i campi!!!");
        return;
    }

    if (localStorage.getItem("datiIniziali") == null) {
        orologiJson = JSON.parse(datiIniziali);
        localStorage.setItem("datiIniziali", datiIniziali);
    } else {
        orologiJson = JSON.parse(localStorage.getItem("datiIniziali"));
    }

    let img = "";
    switch (lstColor.value) {
        case "Red":
            img = "red_cardigan.jpg";
            break;
        case "Black":
            img = "black_cardigan.jpg";
            break;
        case "Burgundy":
            img = "burgundy_cardigan.jpg";
            break;
        case "Blue":
            img = "blue_cardigan.jpg";
            break;
    }

    let orologio = { "color": lstColor.value, "image": img };
    let optChecked = document.querySelector("input[name=optGender]:checked").value;
    let trovato = false;
    for (const gender of orologiJson) {
        if (gender["gender"] == optChecked) {
            for (const model of gender["models"]) {
                if (model["code"] == txtCode.value) {
                    model["watches"].push(orologio);
                    trovato = true;
                    break;
                }
            }
            if (!trovato) {
                let model = {"code":txtCode.value,"price":parseFloat(txtPrice.value),"watches":[orologio]}
                gender["models"].push(model);
            }
            break;
        }
    }

    localStorage.setItem("datiIniziali",JSON.stringify(orologiJson));

    history.back();
}

