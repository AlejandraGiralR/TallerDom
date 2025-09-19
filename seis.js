/*Utilizando el código anexo, poner el evento change al listado para poder saber que sabor de helado se escogió.*/

let select = document.querySelector(".nieve");
select.addEventListener("change", () => {
    let sabor=select.value;
    document.write("Te gusta el sabor: " + sabor);
    alert("Te gusta el sabor: " + sabor);
});