
import { Tarea } from './tarea.js';

export class GestorTareas {
    constructor(almacenamiento) {
        this.almacenamiento = almacenamiento;
        this.tareas = this.almacenamiento.cargar();

        this.siguienteId = this.tareas.length > 0
            ? Math.max(...this.tareas.map(tarea => tarea.id)) + 1
            : 1;
    }

    crearTarea(titulo, descripcion) {
        if (typeof titulo !== 'string' || !titulo.trim()) {
            throw new Error('El título de la tarea es obligatorio');
        }

        if (typeof descripcion !== 'string') {
            throw new Error('La descripción debe ser un texto');
        }

        const tarea = new Tarea(
            this.siguienteId,
            titulo.trim(),
            descripcion.trim()
        );

        this.tareas.push(tarea);
        this.siguienteId++;

        this.almacenamiento.guardar(this.tareas);

        return tarea;
    }

    consultarTareas() {
        return [...this.tareas];
    }

    actualizarEstado(id, nuevoEstado) {
        if (!Number.isInteger(id) || id <= 0) {
            throw new Error('El identificador de la tarea no es válido');
        }

        const tarea = this.tareas.find(t => t.id === id);

        if (!tarea) {
            throw new Error('No se encontró la tarea indicada');
        }

        tarea.actualizarEstado(nuevoEstado);
        this.almacenamiento.guardar(this.tareas);

        return tarea;
    }

    eliminarTarea(id) {
        if (!Number.isInteger(id) || id <= 0) {
            throw new Error('El identificador de la tarea no es válido');
        }

        const indice = this.tareas.findIndex(t => t.id === id);

        if (indice === -1) {
            throw new Error('No se encontró la tarea que desea eliminar');
        }

        const [eliminada] = this.tareas.splice(indice, 1);

        this.almacenamiento.guardar(this.tareas);

        return eliminada;
    }
}
