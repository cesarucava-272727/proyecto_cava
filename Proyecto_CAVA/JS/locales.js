let localeslima = [
    {
        local: "Centro comercial Jockey Plaza",
        celular: "950 662 790",
        direccion: "Avenida Javier Prado Este 4200",
        horario: "horario= 10:00 a 22:00 hrs.",
        fotografia: "Imagenes/locales/tienda de chocotejas cava en jockey plaza.webp"
    },
    {
        local: "Centro comercial Plaza Norte",
        celular: "930 782 324",
        direccion: "Tienda 345 piso 2",
        horario: "horario= 10:00 a 22:00 hrs.",
        fotografia: "Imagenes/locales/tienda de chocotejas cava en plaza norte.webp"
    },
    {
        local: "ICA Centro comercial la Rambla San Borja",
        celular: "987 323 785",
        direccion: "Avenida Javier Prado Este 4200",
        horario: "horario= 10:00 a 22:00 hrs.",
        fotografia: "Imagenes/locales/tienda de chocotejas cava en real plaza salaverry1.webp"
    }  
];

let contenedorLocalesLima = document.getElementById("contenedorlocalLima");

localeslima.forEach(item => {
    let div = document.createElement("div");

    let localeslima = document.createElement("h2");
    localeslima.textContent = item.local;
    localeslima.style.fontWeight = "bold";

    let localeslima1 = document.createElement("h2");
    localeslima1.textContent = item.celular;
  

    let localeslima2 = document.createElement("h2");
    localeslima2.textContent = item.horario;
   
  

    let img = document.createElement("img");
    img.src = item.fotografia;
    img.width = 400;

    div.appendChild(localeslima);
    div.appendChild(localeslima1);
    div.appendChild(localeslima2);
    div.appendChild(img);
    
    contenedorLocalesLima.appendChild(div);
});

// let div = document.createElement("div");
// div.classList.add("item"); 

// img.style.width = "100%";
// img.style.borderRadius = "10px";



let localesProvincia = [
    {
        local: "Local Ica - Centro",
        celular: "903 345 756",
        direccion: "Calle Cajamarca 139",
        horario: "horario= Lun-Sáb 09:00h a 19:00h | Dom 09:00h a 17:00h.",
        fotografia: "Imagenes/locales/tienda de chocotejas Ica.webp"
    },
    {
        local: "Local Ica - Huancayo",
        celular: "934 678 895",
        direccion: "Jr. Áncash 262.",
        horario: "horario= Lun-Dom 10:00h a 22:00h",
        fotografia: "Imagenes/locales/tienda de chocotejas Huancayo.webp"
    }
];

let contenedorLocalesProvincia = document.getElementById("contenedorlocalprovincia");

localesProvincia.forEach(item => {
    let div = document.createElement("div");

    let localesProvincia = document.createElement("h2");
    localesProvincia.textContent = item.local;
    localesProvincia.style.fontWeight = "bold";

    let localesProvincia1 = document.createElement("h2");
    localesProvincia1.textContent = item.celular;
  
    let localesProvincia2 = document.createElement("h2");
    localesProvincia2.textContent = item.horario;

    let img = document.createElement("img");
    img.src = item.fotografia;
    img.width = 400;

    div.appendChild(localesProvincia);
    div.appendChild(localesProvincia1);
    div.appendChild(localesProvincia2);
    div.appendChild(img);
    
    contenedorLocalesProvincia.appendChild(div);
});

// let div = document.createElement("div");
// div.classList.add("item"); 

// img.style.width = "100%";
// img.style.borderRadius = "10px";