// Clase Alquiler
class Alquiler {
    constructor(vehiculoId, cliente, fechaAlquiler, fechaDevolucion) {
        this.id = Date.now(); // Generar un ID único
        this.vehiculoId = vehiculoId;
        this.cliente = cliente;
        this.fechaAlquiler = fechaAlquiler;
        this.fechaDevolucion = fechaDevolucion;
    }

    // Método estático para obtener todos los alquileres
    static obtenerTodos() {
        return JSON.parse(localStorage.getItem('alquileres')) || [];
    }

    // Método estático para guardar un nuevo alquiler
    static guardar(alquiler) {
        const alquileres = Alquiler.obtenerTodos();
        alquileres.push(alquiler);
        localStorage.setItem('alquileres', JSON.stringify(alquileres));
    }
 
    // Método estático para actualizar un alquiler existente
    static actualizar(id, datosActualizados) {
        const alquileres = Alquiler.obtenerTodos();
        const index = alquileres.findIndex(a => a.id === id);
        alquileres[index] = { ...alquileres[index], ...datosActualizados };
        localStorage.setItem('alquileres', JSON.stringify(alquileres));
    }

    // Método estático para eliminar un alquiler
    static eliminar(id) {
        const alquileres = Alquiler.obtenerTodos().filter(a => a.id !== id);
        localStorage.setItem('alquileres', JSON.stringify(alquileres));
    }

    // Método estático para mostrar todos los alquileres en la tabla
    static mostrarAlquileres() {
        const alquileres = Alquiler.obtenerTodos();
        const alquileresTable = document.getElementById('alquileres-table').getElementsByTagName('tbody')[0];
        alquileresTable.innerHTML = ''; // Limpiar la tabla

        alquileres.forEach(alquiler => {
            const vehiculo = Vehiculo.obtenerPorId(alquiler.vehiculoId);
            const row = alquileresTable.insertRow();
            row.innerHTML = `
                <td>${vehiculo ? `${vehiculo.marca} ${vehiculo.modelo}` : 'Desconocido'}</td>
                <td>${alquiler.cliente}</td>
                <td>${alquiler.fechaAlquiler}</td>
                <td>${alquiler.fechaDevolucion}</td>
                <td>
                    <button onclick="editarAlquiler(${alquiler.id})">Editar</button>
                    <button onclick="eliminarAlquiler(${alquiler.id})">Eliminar</button>
                </td>
            `;
        });
    }
}

// Clase Vehiculo (parte importante para obtener los nombres de los vehículos)
class Vehiculo {
    static obtenerTodos() {
        return JSON.parse(localStorage.getItem('vehiculos')) || [];
    }

    static obtenerPorId(id) {
        const vehiculos = Vehiculo.obtenerTodos();
        return vehiculos.find(v => v.id === id);
    }

    static llenarSelectVehiculos() {
        const vehiculos = Vehiculo.obtenerTodos();

        const vehiculoSelect = document.getElementById('selectVehiculo');
        
        vehiculoSelect.innerHTML = '<option value="">Seleccionar Vehículo</option>';

        vehiculos.forEach(vehiculo => {
            const option = document.createElement('option');

            option.value = vehiculo.id;
            option.textContent = `${vehiculo.marca} ${vehiculo.modelo}`;
            vehiculoSelect.appendChild(option);
        });
    }
}

// Función para manejar el formulario de alquileres
document.getElementById('alquiler-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const id = this.dataset.editingId;
    const nuevoAlquiler = new Alquiler(
        parseInt(document.getElementById('selectVehiculo').value),
        document.getElementById('cliente').value,
        document.getElementById('fecha-alquiler').value,
        document.getElementById('fecha-devolucion').value
    );

    if (id) {
        // Actualizar alquiler existente
        Alquiler.actualizar(parseInt(id), nuevoAlquiler);
        delete this.dataset.editingId;
    } else {
        // Guardar nuevo alquiler
        Alquiler.guardar(nuevoAlquiler);
    }

    Alquiler.mostrarAlquileres();
    this.reset();
});

// Función para editar un alquiler
function editarAlquiler(id) {
    const alquiler = Alquiler.obtenerTodos().find(a => a.id === id);
    if (alquiler) {
        document.getElementById('vehiculo').value = alquiler.vehiculoId;
        document.getElementById('cliente').value = alquiler.cliente;
        document.getElementById('fecha-alquiler').value = alquiler.fechaAlquiler;
        document.getElementById('fecha-devolucion').value = alquiler.fechaDevolucion;
        document.getElementById('alquiler-form').dataset.editingId = id;
    }
}

// Función para eliminar un alquiler
function eliminarAlquiler(id) {
    Alquiler.eliminar(id);
    Alquiler.mostrarAlquileres();
}

// Cargar los alquileres y llenar el select de vehículos al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    Alquiler.mostrarAlquileres();
    Vehiculo.llenarSelectVehiculos();
});
