/*Utilizando el código anexo de HTML y CSS, poner el evento click al botón (=) y modifica la clase sidebar del css, ponienle left: 0 para que salga el menu lateral o left: -200px para ocultar el menú lateral,  el Botón de la (X) debes poner el evento click para poder ocultar el menú lateral*/

let botonOpen = document.querySelector(".openbtn")
botonOpen.addEventListener("click", () => {
    let menu = document.querySelector(".sidebar");
    menu.style.left = "0";
});

 let botonClose = document.querySelector(".closebtn")
botonClose.addEventListener("click", () => {
    let menu = document.querySelector(".sidebar");
    menu.style.left = "-200px";
}); 