let productos = [
    {
        nombre: "Caja chocotejas Chinchin-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de chinchin 12 unidades Cava 2.webp"
    },
    {
        nombre: "Caja chocotejas Coco-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de coco 12 unidades Cava 2.webp"
    },
    {
        nombre: "Caja chocotejas Guindones-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de guindones 12 unidades Cava 2.webp"
    },
    {
        nombre: "Caja chocotejas Mani-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de mani 12 unidades Cava 2.webp"
    },
    {
        nombre: "Caja chocotejas Pasas borrachas-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de pasas borrachas 12 unidades Cava 2.webp"
    },
    {
        nombre: "Caja chocotejas Pecanas-12",
        fotografia: "Imagenes/productos/Caja de chocotejas de pecanas 12 unidades Cava 2.webp"
    }
];



let contenedorDEproductos = document.getElementById("contenedorproductos");

productos.forEach(item => {
    let div = document.createElement("div");

    let nombreproducto = document.createElement("h2");
    nombreproducto.textContent = item.nombre;
    nombreproducto.style.fontWeight = "bold";
    nombreproducto.style.textAlign = "center";

    let img = document.createElement("img");
    img.src = item.fotografia;
    img.width = 400;

    div.appendChild(img);
    div.appendChild(nombreproducto);

    contenedorDEproductos.appendChild(div);
});


let div = document.createElement("div");
div.classList.add("item"); 

img.style.width = "100%";
img.style.borderRadius = "10px";