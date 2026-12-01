
import fs from 'node:fs';
import path from 'node:path';
import { Tarea } from './tarea.js';

export class AlmacenamientoJSON {
    constructor(rutaArchivo = './data/tareas.json') {
        this.rutaArchivo = path.resolve(rutaArchivo);
    }

    cargar() {
        try {
            if (!fs.existsSync(this.rutaArchivo)) {
                return [];
            }

            const contenido = fs.readFileSync(this.rutaArchivo, 'utf-8');

            if (!contenido.trim()) {
                return [];
            }

            const datos = JSON.parse(contenido);

            if (!Array.isArray(datos)) {
                throw new Error('El archivo JSON no contiene una lista de tareas');
            }

            return datos.map(dato => {
                const tarea = Object.assign(
                    Object.create(Tarea.prototype),
                    dato
                );

                return tarea;
            });

        } catch (error) {
            throw new Error(`Error al cargar las tareas: ${error.message}`);
        }
    }

    guardar(tareas) {
        try {
            const directorio = path.dirname(this.rutaArchivo);

            if (!fs.existsSync(directorio)) {
                fs.mkdirSync(directorio, { recursive: true });
            }

            const contenido = JSON.stringify(tareas, null, 4);

            fs.writeFileSync(this.rutaArchivo, contenido, 'utf-8');

        } catch (error) {
            throw new Error(`Error al guardar las tareas: ${error.message}`);
        }
    }
}
