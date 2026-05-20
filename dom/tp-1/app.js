//rechercher dans le DOM l'élément qui a pour id "temp"
const tempElement = document.querySelector("#temp")
//const tempElement = document.getElementById("temp")
const toFahrenheit = document.querySelector("#toFahrenheit")
const toCelsius = document.querySelector("#toCelsius")
const result = document.querySelector("#result")
const bouton = document.querySelector("#convertBtn")
const form = document.querySelector("#convertForm")

//ajouter un écouteur d'événement sur le bouton de conversion
//bouton.addEventListener("click", convertir)
form.addEventListener("submit", convertir)
function convertir(evenement) {
    //empêcher le comportement par défaut du formulaire
    evenement.preventDefault()
    console.log(evenement);
    //récupérer la valeur de l'input
    let temp = Number(tempElement.value)
    let unite = ""

    if (toFahrenheit.checked) {
        temp = temp * 1.8 + 32
        unite = "°F"
    }
    if (toCelsius.checked) {
        temp = (temp - 32) / 1.8
        unite = "°C"
    }
    result.textContent = temp.toFixed(2) + unite
}

form.addEventListener("submit", (evenement)  =>{
    evenement.preventDefault()
    let temp = Number(tempElement.value)
    let unite = ""
    if (toFahrenheit.checked) {
        temp = temp * 1.8 + 32
        unite = "°F"
    }
    if (toCelsius.checked) {
        temp = (temp - 32) / 1.8
        unite = "°C"
    }
    result.textContent = temp.toFixed(2) + unite
})