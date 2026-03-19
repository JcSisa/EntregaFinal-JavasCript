
//mostrar prodructos desde data.json
function cargarProductos() {
    fetch('./db/data.json')
        .then(response => response.json())
        .then(data => {
            ProductosTienda = data;
            mostrarProductos(data);
        })
        .catch(error => {
            console.error('Error al cargar los productos:', error);
            document.getElementById("tienda").innerHTML = `<h2>Error al cargar los productos. Por favor, intenta nuevamente más tarde.</h2>`;
        });
}


// Mostrar los productos 

function mostrarProductos(ProductosTienda) {
    let card = ""
    if(ProductosTienda.length > 0) {
        ProductosTienda.forEach(producto => {
            card += `
            <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h4>${producto.nombre}</h4>
                    <p>Precio: $${producto.precio}</p>
                    <a href="#" class="btn btn-primary" onclick="agregarAlCarrito(${producto.id})">Comprar</a>
                </div>
            </div>
            `
        });
    } else {
        card = `<h2>No hay productos disponibles</h2> `}   
    document.getElementById("tienda").innerHTML = card  
     mostrarCantidadCarrito();
}

function agregarAlCarrito(id) {
    if(validarProductoEnCarrito(id)) {
        incrementarCantidad(id);
    } else {
        let producto = ProductosTienda.find(producto => producto.id === id);            
         if(producto) {
            let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
            carrito.push(producto);
            localStorage.setItem("carrito", JSON.stringify(carrito));
        } else {
            alert("Producto no encontrado");
    }    
    } 
    mostrarCantidadCarrito();
}

function incrementarCantidad(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let productoEnCarrito = carrito.find(producto => producto.id === id);
    if(productoEnCarrito) {
        productoEnCarrito.cantidad = (productoEnCarrito.cantidad || 1) + 1;
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }
}   

// validar existencia del producto en el carrito
function validarProductoEnCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    return carrito.some(producto => producto.id === id);
}



function mostrarCantidadCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let cantidad = carrito.reduce((total, producto) => total + (producto.cantidad || 1), 0);
    document.getElementById("cantidadCarrito").innerText = cantidad;
}




cargarProductos();


