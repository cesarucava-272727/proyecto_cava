const form = document.getElementById("formPedido");
const lista = document.getElementById("listaPedidos");

let pedidos = [];

form.addEventListener("submit", function(e){

    e.preventDefault();

    let cliente = document.getElementById("cliente").value;
    let producto = document.getElementById("producto").value;
    let cantidad = Number(document.getElementById("cantidad").value);
    let precio = Number(document.getElementById("precio").value);

    let total = cantidad * precio;

    let pedido = {
        cliente,
        producto,
        cantidad,
        precio,
        total
    };

    pedidos.push(pedido);

    mostrarPedidos();

    form.reset();
});

function mostrarPedidos(){

    lista.innerHTML="";

    pedidos.forEach((p,i)=>{

        let tarjeta = document.createElement("div");
        tarjeta.classList.add("card");

        tarjeta.innerHTML = `
            <h3>${p.producto}</h3>
            <p><strong>Cliente:</strong> ${p.cliente}</p>
            <p>Cantidad: ${p.cantidad}</p>
            <p>Precio: S/ ${p.precio}</p>
            <p class="total">Total: S/ ${p.total}</p>
            <button onclick="eliminar(${i})">Eliminar</button>
        `;

        lista.appendChild(tarjeta);

    });
}

function eliminar(index){
    pedidos.splice(index,1);
    mostrarPedidos();
}