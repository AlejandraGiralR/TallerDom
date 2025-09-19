/*9. Utilizando el código anexo y con el evento scroll hacer que el menú al bajar cambie de color de fondo y al subir quede con el mismo color que tenia anteriormente

10.Utilizando el código anexo anterior y con el evento scroll hacer que aparezca el botón en la parte baja y al darle click al botón hacer que suba el menú y se oculta de nuevo el botón
*/

// Referencias a los elementos
let myBtn = document.getElementById("myBtn");
let menu = document.getElementById("menu");

// Guardar color original del menú
let originalColor = menu.style.backgroundColor;

// Detectar el scroll
window.onscroll = function() {
  // Mostrar/ocultar el botón
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    myBtn.style.display = "block";
  } else {
    myBtn.style.display = "none";
  }

  // Cambiar color del menú si el scroll es mayor a 50px
  if (document.documentElement.scrollTop > 50) {
    menu.style.backgroundColor = "blue"; // Color cuando baja
  } else {
    menu.style.backgroundColor = originalColor; // Color original al subir
  }
};

// Función para subir arriba
myBtn.onclick = function() {
  document.body.scrollTop = 0; 
  document.documentElement.scrollTop = 0; 
}