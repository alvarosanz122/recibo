function ejemplo() {
    let cliente;
    let cantidad;
    let producto = "lenteja";
    let costo = 5;
    let resultado;

    cliente = prompt("nombre del cliente");
    cantidad = prompt("cantidad de lentejas a comprar");
    resultado = costo * cantidad;

    document.getElementById("demo1").innerHTML = cliente;
    document.getElementById("demo2").innerHTML = producto;
    document.getElementById("demo3").innerHTML = costo;
    document.getElementById("demo4").innerHTML = cantidad;
    document.getElementById("demo5").innerHTML = resultado;





}