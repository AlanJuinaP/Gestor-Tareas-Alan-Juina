
export class Tarea {
    constructor(id, titulo, descripcion) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.estado = 'pendiente';
        this.fechaCreacion = new Date().toISOString();
    }

    actualizarEstado(nuevoEstado) {
        const estadosPermitidos = ['pendiente', 'completada'];

        if (!estadosPermitidos.includes(nuevoEstado)) {
            throw new Error('El estado indicado no es válido');
        }

        this.estado = nuevoEstado;
    }
}
