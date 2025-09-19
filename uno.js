/* 1.Utilizando el código anexo de HTML y CSS, 
Debes activar la vista para celulares en el navegador y poner el evento click al botón del menú móvil para que pueda funcionar. realiza el código correspondiente en javascript para colocar y quitar la clase responsive que se encuentre en el css*/

let boton = document.querySelector(".icon");
boton.addEventListener("click", () => {
    //alert("Hola Mundo");
    let menu = document.querySelector("#myNavbar");
    menu.classList.toggle("responsive")
});