la parte js:
let darkBtn = document.querySelector("#darkmode")
let documento = document.querySelector("html")

function alternarModoDark(params){
    documento.classList.toggle("dark")

}

darkBtn.addEventListener("click", alternarModoDark)
