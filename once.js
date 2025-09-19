/*Utilizando el código anexo  y con el evento load hacer que aparezca un icono que simula que la pagina esta cargando y después de 3 segundos debe desaparecer*/


window.onload = function() {
    let loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.display = "none";
    }, 3000);
}   