const productosDisponibles = [
    { id: 1, nombre: "Heladito de leche", precio: 1 },
    { id: 2, nombre: "Heladito de chocolate", precio: 2 },
    { id: 3, nombre: "Arroz con leche", precio: 3 },
    { id: 4, nombre: "Flan", precio: 3 },
    { id: 5, nombre: "Budín", precio: 3 },
    { id: 6, nombre: "Gelatina", precio: 3 },
];

let carrito = [];

function agregarCarrito(id, boton) {
    const producto = productosDisponibles.find(p => p.id === id);
    const existe = carrito.find(p => p.id === id);

    if (existe) {
        existe.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    if (boton) {
        boton.textContent = "¡Agregado! ✓";
        setTimeout(() => { boton.textContent = "Agregar al carrito"; }, 1000);
    }

    mostrarCarrito();
}

function aumentarCantidad(id) {
    const p = carrito.find(p => p.id === id);
    if (p) p.cantidad += 1;
    mostrarCarrito();
}

function disminuirCantidad(id) {
    const p = carrito.find(p => p.id === id);
    if (p) {
        p.cantidad -= 1;
        if (p.cantidad <= 0) {
            carrito = carrito.filter(item => item.id !== id);
        }
    }
    mostrarCarrito();
}

function eliminarProducto(id) {
    carrito = carrito.filter(p => p.id !== id);
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total");
    lista.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        lista.innerHTML = `<p style="color:#a16c85;">Tu carrito está vacío 💗</p>`;
    } else {
        carrito.forEach(p => {
            total += p.precio * p.cantidad;
            lista.innerHTML += `
                <div class="item-carrito">
                    <span>${p.nombre}</span>
                    <span>${p.precio} Bs</span>
                    <span class="controles">
                        <button onclick="disminuirCantidad(${p.id})">−</button>
                        <span>${p.cantidad}</span>
                        <button onclick="aumentarCantidad(${p.id})">+</button>
                    </span>
                    <span>${p.precio * p.cantidad} Bs</span>
                    <button class="eliminar" onclick="eliminarProducto(${p.id})">🗑️</button>
                </div>
            `;
        });
    }

    totalElemento.textContent = total;

    // Contador de arriba
    let contador = document.getElementById("contador-carrito");
    let listaMini = document.getElementById("lista-mini-carrito");
    let miniTotal = document.getElementById("mini-total");

    if (contador) {
        let totalProductos = 0;
        carrito.forEach(p => totalProductos += p.cantidad);
        contador.textContent = totalProductos;
    }

    // Mini carrito de arriba
    if (listaMini && miniTotal) {
        listaMini.innerHTML = "";
        if (carrito.length === 0) {
            listaMini.innerHTML = `<p style="text-align:center; color:#a16c85; font-size:13px;">Tu carrito está vacío 💗</p>`;
        } else {
            carrito.forEach(p => {
                listaMini.innerHTML += `
                    <div class="item-mini">
                        <span>${p.nombre} x${p.cantidad}</span>
                        <span>${p.precio * p.cantidad} Bs</span>
                        <span class="controles-mini">
                            <button onclick="disminuirCantidad(${p.id})">−</button>
                            <button onclick="aumentarCantidad(${p.id})">+</button>
                        </span>
                    </div>
                `;
            });
        }
        miniTotal.textContent = total;
    }
}

function abrirCerrarCarrito() {
    const mini = document.getElementById("mini-carrito");
    mini.classList.toggle("oculto");
}

// Cerrar si haces clic fuera
document.addEventListener("click", function(e) {
    const contenedor = document.querySelector(".carrito-contenedor");
    const mini = document.getElementById("mini-carrito");
    if (contenedor && !contenedor.contains(e.target) && mini) {
        mini.classList.add("oculto");
    }
});

mostrarCarrito();