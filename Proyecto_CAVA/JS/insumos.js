
let insumos = [
    {
        nombre: "Chinchin",
        fotografia: "Imagenes/insumos/insumo_chinchin.webp"
    },
    {
        nombre: "Coco",
        fotografia: "Imagenes/insumos/insumo_coco.webp"
    },
    {
        nombre: "Guindones",
        fotografia: "Imagenes/insumos/insumo_guindones.webp"
    },
    {
        nombre: "Mani",
        fotografia: "Imagenes/insumos/insumo_mani.webp"
    },
    {
        nombre: "Pasa borrachas",
        fotografia: "Imagenes/insumos/insumo_pasas_borrachas.webp"
    },
    {
        nombre: "Pecanas",
        fotografia: "Imagenes/insumos/insumo_pecanas.webp"
    },
    {
        nombre: "Cobertura negusa",
        fotografia: "Imagenes/insumos/insumo_cobertura_negusa.webp"
    },
    {
        nombre: "Majablanco Nestle",
        fotografia: "Imagenes/insumos/insumo_manjarblanco_nestle.webp"
    }
    
];

let contenedorDEinsumos = document.getElementById("contenedorinsumos");

insumos.forEach(item => {
    let div = document.createElement("div");

    let nombreinsumo = document.createElement("h2");
    nombreinsumo.textContent = item.nombre;
    nombreinsumo.style.fontWeight = "bold";
    nombreinsumo.style.textAlign = "center";

    let img = document.createElement("img");
    img.src = item.fotografia;
    img.width = 400;

    div.appendChild(nombreinsumo);
    div.appendChild(img);

    contenedorDEinsumos.appendChild(div);
});

let div = document.createElement("div");
div.classList.add("item"); 

img.style.width = "100%";
img.style.borderRadius = "10px";