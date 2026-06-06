const API_URL = "http://localhost:8080/productos";

const tablaProductos = document.getElementById("tablaProductos");
const modal = document.getElementById("modal");
const btnNuevo = document.getElementById("btnNuevo");
const closeModal = document.getElementById("closeModal");
const productoForm = document.getElementById("productoForm");

const searchInput = document.getElementById("searchInput");

let productos = [];
let editandoId = null;

btnNuevo.addEventListener("click", () => {
    abrirModal();
});

closeModal.addEventListener("click", cerrarModal);

window.addEventListener("click", (e) => {
    if(e.target === modal){
        cerrarModal();
    }
});

searchInput.addEventListener("input", () => {
    renderizarTabla(searchInput.value);
});

productoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const producto = {
        codigo: document.getElementById("codigo").value,
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        precio: parseFloat(document.getElementById("precio").value),
        cantidad: parseInt(document.getElementById("cantidad").value),
        estado: document.getElementById("estado").value
    };

    try{

        if(editandoId){

            await fetch(`${API_URL}/${editandoId}`,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(producto)
            });

        }else{

            await fetch(API_URL,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(producto)
            });

        }

        cerrarModal();
        obtenerProductos();

    }catch(error){
        console.error(error);
    }

});

async function obtenerProductos(){

    try{

        const response = await fetch(API_URL);
        productos = await response.json();

        renderizarTabla();
        actualizarDashboard();

    }catch(error){
        console.error("Error:", error);
    }

}

function renderizarTabla(filtro = ""){

    tablaProductos.innerHTML = "";

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
        producto.codigo.toLowerCase().includes(filtro.toLowerCase())
    );

    filtrados.forEach(producto => {

        tablaProductos.innerHTML += `
            <tr>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.descripcion}</td>
                <td>$${producto.precio}</td>
                <td>${producto.cantidad}</td>

                <td>
                    <span class="estado ${producto.estado.toLowerCase()}">
                        ${producto.estado}
                    </span>
                </td>

                <td>
                    <div class="actions">

                        <button 
                            class="btn-edit"
                            onclick="editarProducto(${producto.id})"
                        >
                            Editar
                        </button>

                        <button 
                            class="btn-delete"
                            onclick="eliminarProducto(${producto.id})"
                        >
                            Eliminar
                        </button>

                    </div>
                </td>
            </tr>
        `;
    });

}

function actualizarDashboard(){

    document.getElementById("totalProductos").textContent =
        productos.length;

    document.getElementById("productosActivos").textContent =
        productos.filter(p => p.estado === "Activo").length;

    document.getElementById("stockTotal").textContent =
        productos.reduce((acc,p) => acc + p.cantidad, 0);

}

function abrirModal(producto = null){

    modal.classList.remove("hidden");

    if(producto){

        document.getElementById("modalTitle").textContent =
            "Editar Producto";

        document.getElementById("codigo").value = producto.codigo;
        document.getElementById("nombre").value = producto.nombre;
        document.getElementById("descripcion").value = producto.descripcion;
        document.getElementById("precio").value = producto.precio;
        document.getElementById("cantidad").value = producto.cantidad;
        document.getElementById("estado").value = producto.estado;

        editandoId = producto.id;

    }else{

        productoForm.reset();

        document.getElementById("modalTitle").textContent =
            "Nuevo Producto";

        editandoId = null;
    }

}

function cerrarModal(){
    modal.classList.add("hidden");
}

function editarProducto(id){

    const producto = productos.find(p => p.id === id);

    abrirModal(producto);

}

async function eliminarProducto(id){

    const confirmar = confirm(
        "¿Deseas eliminar este producto?"
    );

    if(!confirmar) return;

    try{

        await fetch(`${API_URL}/${id}`,{
            method:"DELETE"
        });

        obtenerProductos();

    }catch(error){
        console.error(error);
    }

}

obtenerProductos();