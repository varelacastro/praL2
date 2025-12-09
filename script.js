
function alertaPedido() {
    alert("¡Tu pedido ha sido agregado al carrito!");
}
function confirmarPedido() {
    let nombre = document.getElementById("nombre").value;
    let platillo = document.getElementById("platillo").value;
    let direccion = document.getElementById("direccion").value;

    document.getElementById("mensaje").innerText =
        "Gracias " + nombre + ". Tu pedido de " + platillo + " llegará a " + direccion;
}