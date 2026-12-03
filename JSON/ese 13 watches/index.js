"use strict";

const table = document.getElementsByTagName("table")[0]
const tbody = table.querySelector("tbody")

const gender = document.querySelector(".gender")
const lstGender = gender.querySelector("select")

const btnInserisci = document.getElementsByClassName("inserisci")[0]

let filtoScelta = "All"
let orologiJson;

avvia();

function avvia() {
    if (localStorage.getItem("datiIniziali") == null) {
        orologiJson = JSON.parse(datiIniziali);
        localStorage.setItem("datiIniziali", datiIniziali);
    } else {
        orologiJson = JSON.parse(localStorage.getItem("datiIniziali"));
    }
    lstGender.addEventListener("change", lstGenderChange);
    btnInserisci.addEventListener("click", function () {
        open("inserisci.html","_self");
    })
    caricaOrologi();
   
}

function lstGenderChange() {
    filtoScelta = lstGender.value;
    tbody.innerHTML = "";
    caricaOrologi();
}

function caricaOrologi() {
    for (const gender of orologiJson) {
        for (const models of gender["models"]) {
            for (const watch of models["watches"]) {
                if (filtoScelta == "All" || filtoScelta == gender["gender"]) {
                    let tr = document.createElement("tr");
                    tbody.appendChild(tr);

                    let td = document.createElement("td");
                    td.textContent = gender["gender"];
                    tr.appendChild(td);

                    td = document.createElement("td");
                    td.textContent = models["code"];
                    tr.appendChild(td);

                    td = document.createElement("td");
                    td.textContent = models["price"];
                    tr.appendChild(td);

                    td = document.createElement("td");
                    td.textContent = watch["color"];
                    tr.appendChild(td);

                    td = document.createElement("td");
                    let img = document.createElement("img");
                    img.src = `./img/${watch["image"]}`;
                    td.appendChild(img);
                    tr.appendChild(td);
                }
            }
        }
    }
}
