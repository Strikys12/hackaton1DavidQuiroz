const productos = [
    {
        id: 1,
        nombre: "Papas Belial (Las Clásicas)",
        precio: 18900,
        descripcion: "Papas rústicas doradas en el inframundo, bañadas en lava de queso cheddar fundido, tocineta crujiente y cebollín fresco.",
        imagen: "/img/papasBelial.png"
    },
    {
        id: 2,
        nombre: "Papas Lucifer",
        precio: 24900,
        descripcion: "Cama infernal de papas crujientes, salchicha artesanal ahumada, queso mozzarella derretido, maíz dulce y suero costeño picante.",
        imagen: "/img/papasLucifer.png"
    },
    {
        id: 3,
        nombre: "Papas Astaroth ",
        precio: 26900,
        descripcion: "Papas en cascos con abundante bondiola de cerdo desmechada en cocción lenta, bañada en salsa BBQ ahumada y cebolla crispy.",
        imagen: "/img/papasAstaroth.png"
    },
    {
        id: 4,
        nombre: "Papas Belial (Trufadas)",
        precio: 21900,
        descripcion: "Papas delgadas perfumadas con aceite de trufa negra, queso parmesano madurado y una pizca de especias oscuras.",
        imagen: "/img/papasBelial.png"
    },
    {
        id: 5,
        nombre: "Papas Mefisto Supreme 👑",
        precio: 34900,
        descripcion: "La creación suprema del pacto: doble porción de papas rústicas, pulled pork BBQ, tocineta ahumada, doble cheddar, jalapeños y salsa secreta Mefisto.",
        imagen: "/img/papasMefisto.png"
    }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("contenedor-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const cartCount = document.getElementById("cart-count");
const btnVaciar = document.getElementById("vaciar-carrito");


function renderizarProductos() {
    if (!contenedorProductos) return;
    contenedorProductos.innerHTML = "";
    productos.forEach(producto => {
        const columna = document.createElement("div");
        columna.className = "col-12 col-md-6 col-lg-4";
        columna.innerHTML = `
      <div class="card h-100 bg-dark text-white border-warning border-opacity-25 shadow-sm rounded-4 overflow-hidden">
        <img src="${producto.imagen}" class="card-img-top w-100 object-fit-cover" alt="${producto.nombre}" style="aspect-ratio: 16/9; object-position: top;">
        <div class="card-body d-flex flex-column p-4">
          <h5 class="card-title fw-bold text-warning mb-2">${producto.nombre}</h5>
          <p class="card-text text-white-50 flex-grow-1 small">${producto.descripcion}</p>
          <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-secondary border-opacity-50">
            <span class="fs-5 fw-bold text-warning">$${producto.precio.toLocaleString("es-CO")}</span>
            <button class="btn btn-warning btn-sm fw-bold text-dark rounded-pill px-3" onclick="agregarAlCarrito(${producto.id})">
              <i class="bi bi-plus-lg me-1"></i> Agregar
            </button>
          </div>
        </div>
      </div>
    `;
        contenedorProductos.appendChild(columna);
    })
}

function agregarAlCarrito(id) {
    const productoEncontrado = productos.find(producto => producto.id === id);
    const existeEnCarrito = carrito.find(item => item.id === id);
    if (existeEnCarrito) {
        existeEnCarrito.cantidad++;
    } else {
        carrito.push({ ...productoEncontrado, cantidad: 1 });
    }
    actualizarCarrito();

}

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = `
            <li class="list-group-item bg-transparent text-white-50 text-center py-4 border-0">
                Tu carrito está vacío. ¡Elige tu tentación!
            </li>`;
    } else {

        carrito.forEach(item => {
            const li = document.createElement("li");
            li.className = "list-group-item bg-dark text-white border-secondary border-opacity-50 d-flex justify-content-between align-items-center py-3";

            li.innerHTML = `
                <div>
                    <h6 class="mb-0 fw-bold text-warning">${item.nombre}</h6>
                    <small class="text-white-50">$${item.precio.toLocaleString("es-CO")} x ${item.cantidad}</small>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <span class="fw-bold text-warning">$${(item.precio * item.cantidad).toLocaleString("es-CO")}</span>
                    <button class="btn btn-sm btn-outline-danger border-0" onclick="eliminarDelCarrito(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `;
            listaCarrito.appendChild(li);
        });
    }


    const totalPagar = carrito.reduce((acumulador, item) => acumulador + (item.precio * item.cantidad), 0);
    const totalUnidades = carrito.reduce((acumulador, item) => acumulador + item.cantidad, 0);

    totalCarrito.textContent = `$${totalPagar.toLocaleString("es-CO")}`;
    cartCount.textContent = totalUnidades;
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
        carrito = [];
        actualizarCarrito();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarProductos();
    actualizarCarrito();
});