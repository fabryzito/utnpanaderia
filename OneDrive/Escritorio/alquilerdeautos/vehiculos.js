// Clase Vehiculo
class Vehiculo {
    constructor(marca, modelo, anio) {
        this.id = Date.now(); // Generar un ID único
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
    }

    // Método estático para obtener todos los vehículos
    static obtenerTodos() {
        return JSON.parse(localStorage.getItem('vehiculos')) || [];
    }

    // Método estático para guardar un vehículo
    static guardar(vehiculo) {  
        const vehiculos = Vehiculo.obtenerTodos();
        vehiculos.push(vehiculo);
        localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
    }

    // Método estático para actualizar un vehículo existente
    static actualizar(id, datosActualizados) {
        const vehiculos = Vehiculo.obtenerTodos();
        const index = vehiculos.findIndex(v => v.id === id);
        vehiculos[index] = { ...vehiculos[index], ...datosActualizados }; // Actualizar los datos
        localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
    }

    // Método estático para eliminar un vehículo
    static eliminar(id) {
        let vehiculos = Vehiculo.obtenerTodos();
        vehiculos = vehiculos.filter(v => v.id !== id);
        localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
    }

    // Método estático para obtener un vehículo por ID
    static obtenerPorId(id) {
        const vehiculos = Vehiculo.obtenerTodos();
        return vehiculos.find(v => v.id === id);
    }

    // Método estático para mostrar todos los vehículos en la tabla
    static mostrarVehiculos() {
        const vehiculos = Vehiculo.obtenerTodos();
        const vehiculosTable = document.getElementById('vehiculos-table').getElementsByTagName('tbody')[0];
        
        vehiculosTable.innerHTML = ''; // Limpiar la tabla

        vehiculos.forEach(vehiculo => {
            const row = vehiculosTable.insertRow();
            
            row.innerHTML = `
                <td>${vehiculo.marca}</td>
                <td>${vehiculo.modelo}</td>
                <td>${vehiculo.anio}</td>
                <td>
                    <button onclick="editarVehiculo(${vehiculo.id})">Editar</button>
                    <button onclick="eliminarVehiculo(${vehiculo.id})">Eliminar</button>
                </td>
            `;
        });
    }
}

// Función para manejar el formulario de vehículos
document.getElementById('vehiculo-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const id = this.dataset.editingId;
    
    const vehiculoData = {
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        anio: document.getElementById('anio').value
    };

    if (id) {
        // Editar vehículo existente
        Vehiculo.actualizar(parseInt(id), vehiculoData);
        delete this.dataset.editingId;
    } else {
        // Crear un nuevo vehículo
        const nuevoVehiculo = new Vehiculo(vehiculoData.marca, vehiculoData.modelo, vehiculoData.anio);
        Vehiculo.guardar(nuevoVehiculo);
    }

    Vehiculo.mostrarVehiculos();
    this.reset();
});

// Función para editar un vehículo
function editarVehiculo(id) {
    const vehiculo = Vehiculo.obtenerPorId(id);
    if (vehiculo) {
        document.getElementById('marca').value = vehiculo.marca;
        document.getElementById('modelo').value = vehiculo.modelo;
        document.getElementById('anio').value = vehiculo.anio;
        document.getElementById('vehiculo-form').dataset.editingId = id; // Guardar el ID del vehículo en edición
    }

}

// Función para eliminar un vehículo
function eliminarVehiculo(id) {
    Vehiculo.eliminar(id);
    Vehiculo.mostrarVehiculos(); // Actualizar la tabla
}

// Cargar los vehículos al cargar la página
document.addEventListener('DOMContentLoaded', Vehiculo.mostrarVehiculos);


