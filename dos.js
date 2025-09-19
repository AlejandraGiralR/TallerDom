/*2.Utilizando el código anexo de HTML y CSS, 
debes revisar el código anexo y poner el evento click al botón y la clase show de css para que pueda mostrarse el submenú.*/

let boton = document.querySelector(".dropbtn");
boton.addEventListener("click", () => {
    let menu = document.querySelector(".dropdown-content");
    menu.classList.toggle("show");
});