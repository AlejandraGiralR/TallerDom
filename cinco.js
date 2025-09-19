/**Utilizando el código anexo, poner el evento change del checkbox para poder desplegar la información oculta */

let checkbox = document.querySelector("#myCheck");
checkbox.addEventListener("change", () => {
    let text = document.querySelector("#text");     
    if (checkbox.checked) {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }   
});