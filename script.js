/* MENSAJE DE BIENVENIDA */

document.addEventListener("DOMContentLoaded", function() {

    console.log("Bienvenido a mi página de gustos.");

});


/* BOTONES DE NAVEGACIÓN */

const botones = document.querySelectorAll('a[href^="#"]');

botones.forEach(function(boton) {

    boton.addEventListener("click", function() {
        console.log("Navegando a otra sección.");
    });

});

/* =========== CARRITO DE COMPRAS =========== */

/* Chicos, getElementById permite seleccionar
los elementos de nuestro HTML.

Recuerden que los identificadores deben coincidir
exactamente con los que escribimos en HTML. */

const tarjeta = document.getElementById("tarjetaProducto");
const seleccionar = document.getElementById("seleccionarProducto");
const retirar = document.getElementById("retirarProducto");
const mensaje = document.getElementById("mensajeProducto");

const listaCarrito = document.getElementById("listaCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const carritoVacio = document.getElementById("carritoVacio");

/* Guardamos el precio de nuestro producto
en una constante porque no cambiará. */

const precioProducto = 6800;


/* =========== FUNCIÓN ACTUALIZAR CARRITO =========== */

/* Chicos, una función agrupa instrucciones
que podemos ejecutar cada vez que las necesitemos. */

function actualizarCarrito() {

    /* children.length cuenta los elementos
    que se encuentran dentro de nuestra lista. */

    const cantidad = listaCarrito.children.length;

    contadorCarrito.textContent = cantidad;

    /* Multiplicamos la cantidad por el precio. */

    const total = cantidad * precioProducto;

    /* toLocaleString muestra el resultado
    con formato de moneda mexicana. */

    totalCarrito.textContent = total.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

    /* if permite verificar si se cumple una condición. */

    if (cantidad === 0) {

        carritoVacio.style.display = "block";

        /* Retiramos el borde verde del producto. */

        tarjeta.classList.remove(
            "border", "border-success", "border-3"
        );

    } else {

        carritoVacio.style.display = "none";

        /* Agregamos un borde verde al producto. */

        tarjeta.classList.add(
            "border", "border-success", "border-3"
        );

    }

}


/* =========== FUNCIÓN AGREGAR PRODUCTO =========== */

function agregarProducto() {

    /* createElement permite crear un nuevo
    elemento HTML directamente desde JavaScript. */

    const producto = document.createElement("li");

    producto.textContent = "Stick Hockey sobre Hielo - $6,800";

    /* classList.add agrega clases de Bootstrap. */

    producto.classList.add(
        "list-group-item",
        "list-group-item-success"
    );

    /* appendChild agrega un elemento dentro de otro.
    En este caso, agregamos el producto al carrito. */

    listaCarrito.appendChild(producto);

    /* Mostramos un mensaje de color verde. */

    mensaje.textContent = "¡Producto agregado al carrito!";

    mensaje.classList.remove("text-danger");
    mensaje.classList.add("text-success");

    mensaje.style.display = "block";

    /* Ejecutamos la función para actualizar
    la cantidad y el precio de nuestro carrito. */

    actualizarCarrito();

}


/* =========== FUNCIÓN RETIRAR PRODUCTO =========== */

function retirarProducto() {

    /* lastElementChild selecciona el último
    elemento que se encuentra dentro de la lista. */

    const ultimoProducto = listaCarrito.lastElementChild;

    /* Verificamos que exista un producto para retirar. */

    if (ultimoProducto) {

        /* remove elimina un elemento del DOM. */

        ultimoProducto.remove();

        mensaje.textContent = "Producto retirado del carrito.";

    } else {

        mensaje.textContent = "El carrito está vacío.";

    }

    /* Mostramos un mensaje de color rojo. */

    mensaje.classList.remove("text-success");
    mensaje.classList.add("text-danger");

    mensaje.style.display = "block";

    actualizarCarrito();

}


/* =========== EVENTOS DEL CARRITO =========== */

/* Chicos, addEventListener detecta cuando
el usuario hace clic en nuestros botones.

Cada botón ejecutará su función correspondiente. */

seleccionar.addEventListener("click", agregarProducto);

retirar.addEventListener("click", retirarProducto);

/* =========== GALERÍA INTERACTIVA =========== */

/* Seleccionamos nuestro campo de entrada,
el botón y el contenedor de imágenes. */

const urlImagen = document.getElementById("urlImagen");
const agregarImagen = document.getElementById("agregarImagen");
const galeria = document.getElementById("contenedorGaleria");

agregarImagen.addEventListener("click", function(event) {

    event.preventDefault();

    /* Obtenemos la dirección escrita por el usuario. */

    const url = urlImagen.value.trim();

    /* Verificamos que la dirección sea válida. */

    if (url === "" || !urlImagen.checkValidity() ||
        !/^https?:\/\//i.test(url)) {

        alert("Escribe una URL válida.");
        return;

    }

    /* Creamos un nuevo elemento de imagen. */

    const imagen = document.createElement("img");

    imagen.alt = "Imagen de mi galería";

    imagen.classList.add("imagen-galeria", "shadow-sm");

    /* Creamos una columna para nuestra rejilla. */

    const columna = document.createElement("div");

    columna.classList.add("col");

    columna.appendChild(imagen);

    galeria.appendChild(columna);

    /* Si la imagen no carga, eliminamos su columna. */

    imagen.addEventListener("error", function() {

        columna.remove();

        alert("No se pudo cargar la imagen.");

    });

    imagen.src = url;

    /* Limpiamos el campo. */

    urlImagen.value = "";

});

/* =========== LISTA INTERACTIVA DE PENDIENTES =========== */

/* Chicos, seleccionamos los elementos
que vamos a manipular desde JavaScript. */

const nuevaTarea = document.getElementById("nuevaTarea");
const agregarTarea = document.getElementById("agregarTarea");
const eliminarTarea = document.getElementById("eliminarTarea");
const listaTareas = document.getElementById("listaTareas");

/* Utilizamos let porque este número cambiará.
Comenzamos en 4 porque ya tenemos tres tareas. */

let numeroTarea = 4;


/* =========== AGREGAR PENDIENTE =========== */

agregarTarea.addEventListener("click", function(event) {

    event.preventDefault();
    /* Obtenemos el texto escrito por el usuario. */

    const texto = nuevaTarea.value.trim();

    /* Evitamos agregar una tarea vacía. */

    if (texto === "") {

        alert("Escribe un pendiente.");
        return;

    }

    /* Creamos un nuevo elemento li. */

    const tarea = document.createElement("li");

    tarea.textContent = texto;

    /* Asignamos un identificador único
    a cada nueva tarea. */

    tarea.id = "tarea" + numeroTarea;

    /* ++ aumenta el número en una unidad. */

    numeroTarea++;

    /* Agregamos las clases de Bootstrap. */

    tarea.classList.add(
        "list-group-item",
        "list-group-item-success"
    );

    /* Incorporamos la tarea a nuestra lista. */

    listaTareas.appendChild(tarea);

    /* Limpiamos el campo de texto. */

    nuevaTarea.value = "";

});


/* =========== ELIMINAR PENDIENTE =========== */

eliminarTarea.addEventListener("click", function(event) {

    event.preventDefault();

    /* firstElementChild selecciona el primer
    elemento que se encuentra dentro de la lista. */

    const primeraTarea = listaTareas.firstElementChild;

    /* Verificamos que todavía existan pendientes. */

    if (primeraTarea) {

        /* Eliminamos el elemento del DOM. */

        primeraTarea.remove();

    } else {

        alert("Ya no tienes pendientes.");

    }

});

/* =========== INDICACIONES PARA PERSONALIZAR SU TIENDA =========== */

/* Chicos, recuerden que cada uno está desarrollando una página
con una temática diferente, por lo tanto, deberán adaptar
este código de acuerdo con sus propios productos.

1. Modifiquen el precio del producto en la constante
   llamada precioProducto.

2. Dentro de la función agregarProducto(), cambien el nombre
   y el precio que aparecen en producto.textContent,
   de acuerdo con el producto que están vendiendo.

3. Verifiquen que los id de su HTML coincidan con los
   identificadores que estamos utilizando en JavaScript.

4. Este ejemplo permite agregar varias unidades de un mismo
   producto y calcular automáticamente el total de la compra.

5. Si su tienda tiene diferentes productos, deberán asignar
   un nombre, un precio y un identificador único a cada uno
   de ellos, así como conectar sus respectivos botones
   mediante addEventListener.

6. En caso de manejar diferentes precios, deberán adaptar
   la función actualizarCarrito(), para que sume los precios
   de cada producto agregado, en lugar de multiplicar
   la cantidad de productos por un precio fijo.

7. Recuerden que también pueden personalizar los colores,
   mensajes e iconos de acuerdo con el diseño de su página.

Chicos, la finalidad de esta actividad no es que todos tengan
una tienda de Kemonito, sino que comprendan cómo funciona
un carrito de compras mediante la manipulación del DOM
y sean capaces de adaptar estos conocimientos a sus
propios proyectos.

No olviden guardar sus cambios y comprobar que todas
las funcionalidades de su página sigan trabajando
correctamente antes de publicar en GitHub Pages. */

/* Profe Joako */