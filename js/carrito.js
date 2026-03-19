
// Mostrar los productos del carrito
function mostrarProductos() {
     let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
     let card = "";
     if(carrito.length > 0) {
         carrito.forEach(producto => {
             card += `
             <div class="card" style="width: 18rem;">
                 <div class="card-body">
                     <h4>${producto.nombre}</h4>
                     <p>Precio: $${producto.precio}</p>
                     <p>Cantidad: ${producto.cantidad || 1}</p>
                     <button class="btn btn-secondary" onclick="decrementarCantidad(${carrito.indexOf(producto)})">-</button>
                    <button class="btn btn-secondary" onclick="incrementarCantidad(${carrito.indexOf(producto)})">+</button>
                 </div>
                 <button class="btn btn-danger" onclick="mensajeEliminarProducto(${carrito.indexOf(producto)})">Eliminar</button>
             </div>
             `
         });`<button class="btn btn-warning" onclick="vaciarCarrito()">Vaciar Carrito</button>`
        } else {
        card = `<h2>El carrito está vacío</h2> `}   
     document.getElementById("carrito").innerHTML = card   
     document.getElementById("vaciarCarrito").innerHTML = `<button class="btn btn-warning" onclick="mensajeVaciarCarrito()">Vaciar Carrito</button>`
     document.getElementById("finalizarCompra").innerHTML = `<button class="btn btn-success" onclick="finalizarCompra()">Finalizar Compra</button>` 
     mostrarCantidadCarrito();  
    calcularTotal(); 
   }

function eliminarDelCarrito(index) {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarProductos();
}
 

function vaciarCarrito() {
    localStorage.clear();
    mostrarProductos();
}


function calcularTotal() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const total = carrito.reduce((acc, producto) => acc + (producto.precio * (producto.cantidad || 1)), 0);
    document.getElementById("totalCarrito").innerHTML = `<button class="btn btn-success">Total: $${total}</button>`
}   
  

function mostrarCantidadCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let cantidad = carrito.reduce((total, producto) => total + (producto.cantidad || 1), 0);
    document.getElementById("cantidadCarrito").innerText = cantidad;
}

function incrementarCantidad(index) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito[index]) {
        carrito[index].cantidad = (carrito[index].cantidad || 1) + 1;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarProductos();
    }
}

function decrementarCantidad(index) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito[index] && (carrito[index].cantidad || 1) > 1) {
        carrito[index].cantidad = (carrito[index].cantidad || 1) - 1;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarProductos();
    }
}   

function mensajeVaciarCarrito() {
    Swal.fire({
        title: '¿Estás seguro?',
        text: "¡Esta acción no se puede deshacer!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, vaciar carrito',
        cancelButtonText: 'No, cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            vaciarCarrito();
            Swal.fire(
                '¡Se Vació el Carrito!',
                'Tu carrito está vacio.',
                'success'
            )
        }
    })
}

function mensajeCarritoVacio() {
    Swal.fire({
        title: 'El carrito está vacío',
        text: "Agrega productos para finalizar tu compra.",
        icon: 'info',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'Aceptar'
    })
}

function mensajeEliminarProducto(producto) {
    Swal.fire({
        title: '¿Deseas eliminar este producto del carrito?',
        text: "¡Esta acción no se puede deshacer!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'No, cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            eliminarDelCarrito(producto);
            Swal.fire(
                '¡Producto eliminado!',
                'El producto ha sido eliminado del carrito.',
                'success'
            )
        }
    })
}


function mensajeFinalizarCompra() {
  return Swal.fire({
    title: '¿Deseas finalizar tu compra?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    confirmButtonText: 'Sí, finalizar compra',
    cancelButtonText: 'Cancelar'
  }).then(result => result.isConfirmed);
}

function formularioContacto() {
  return Swal.fire({
    title: 'Formulario de Contacto',
    html: `
      <input type="text" id="nombre" class="swal2-input" placeholder="Nombre">
      <input type="text" id="apellido" class="swal2-input" placeholder="Apellido">
      <input type="email" id="email" class="swal2-input" placeholder="Email">
      <input type="text" id="direccion" class="swal2-input" placeholder="Dirección de Envío">
      <input type="text" id="telefono" class="swal2-input" placeholder="Teléfono">
    `,
    confirmButtonText: 'Enviar',
    showCancelButton: true,
    cancelButtonText: 'Cancelar',
    preConfirm: () => {
      const nombre = document.getElementById('nombre').value;
      const apellido = document.getElementById('apellido').value;
      const email = document.getElementById('email').value;
      const direccion = document.getElementById('direccion').value;
      const telefono = document.getElementById('telefono').value;
      if (!nombre || !email || !direccion || !telefono) {
        Swal.showValidationMessage('Complete sus datos y dirección de entrega para finalizar la compra');
        return false;
      }
      return { nombre, apellido, email, direccion, telefono };
    }
  }).then(result => result.isConfirmed ? result.value : null);
}

function resumenCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const total = carrito.reduce((acc, producto) => acc + (producto.precio * (producto.cantidad || 1)), 0);
  let resumen = 'Resumen de tu compra:\n\n';
  carrito.forEach(producto => {
    resumen += `${producto.nombre} - Cantidad: ${producto.cantidad || 1} - Precio: $${producto.precio}\n <br>`;
  });
  resumen += `\nTotal: $${total}`;

  return Swal.fire({
    title: 'Resumen de Compra',
    html: resumen,
    icon: 'info',
    showCancelButton: true,
    confirmButtonText: 'Confirmar pedido',
    cancelButtonText: 'Cancelar'
  }).then(result => result.isConfirmed);
}

function formaDePago() {
  return Swal.fire({
    title: 'Selecciona tu forma de pago',
    input: 'select',
    inputOptions: {
      'tarjeta': 'Tarjeta de Crédito/Débito',
      'efectivo': 'Efectivo'
    },
    inputPlaceholder: 'Selecciona una opción',
    showCancelButton: true,
    confirmButtonText: 'Aceptar',
    cancelButtonText: 'Cancelar',
    preConfirm: (value) => {
      if (!value) {
        Swal.showValidationMessage('Por favor, selecciona una forma de pago');
        return false;
      }
      return value;
    }
  }).then(result => result.isConfirmed ? result.value : null);
}

async function finalizarCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito.length === 0) {
    mensajeCarritoVacio();
    return;
  }

  const quiereFinalizar = await mensajeFinalizarCompra();
  if (!quiereFinalizar) return;

  const datosContacto = await formularioContacto();
  if (!datosContacto) return;

  const metodoPago = await formaDePago();
  if (!metodoPago) return;

  const confirmado = await resumenCompra();
  if (!confirmado) return;

  localStorage.removeItem("carrito");
  mostrarProductos();
  calcularTotal();
  Swal.fire('¡Compra finalizada!', 'Gracias por elegirnos.', 'success');  

}



mostrarProductos();