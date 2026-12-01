
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { GestorTareas } from '../src/gestor.js';
import { AlmacenamientoJSON } from '../src/almacenamiento.js';

describe('Gestor de tareas', () => {
    let gestor;
    let almacenamiento;
    let directorioTemporal;
    let rutaArchivo;

    beforeEach(() => {
        directorioTemporal = fs.mkdtempSync(
            path.join(os.tmpdir(), 'gestor-tareas-')
        );

        rutaArchivo = path.join(directorioTemporal, 'tareas.json');

        almacenamiento = new AlmacenamientoJSON(rutaArchivo);
        almacenamiento.guardar([]);

        gestor = new GestorTareas(almacenamiento);
    });

    afterEach(() => {
        fs.rmSync(directorioTemporal, {
            recursive: true,
            force: true
        });
    });

    // PRUEBAS POSITIVAS

    it('CP-01: debe crear una tarea con datos válidos', () => {
        const tarea = gestor.crearTarea(
            'Estudiar JavaScript',
            'Repasar clases y objetos'
        );

        expect(tarea.id).toBe(1);
        expect(tarea.titulo).toBe('Estudiar JavaScript');
        expect(tarea.estado).toBe('pendiente');
    });

    it('CP-02: debe consultar las tareas registradas', () => {
        gestor.crearTarea('Tarea 1', 'Primera actividad');
        gestor.crearTarea('Tarea 2', 'Segunda actividad');

        const tareas = gestor.consultarTareas();

        expect(tareas).toHaveLength(2);
    });

    it('CP-03: debe actualizar el estado de una tarea', () => {
        const tarea = gestor.crearTarea(
            'Realizar proyecto',
            'Terminar el proyecto'
        );

        gestor.actualizarEstado(tarea.id, 'completada');

        expect(gestor.consultarTareas()[0].estado)
            .toBe('completada');
    });

    it('CP-04: debe eliminar una tarea existente', () => {
        const tarea = gestor.crearTarea(
            'Comprar materiales',
            'Adquirir materiales'
        );

        gestor.eliminarTarea(tarea.id);

        expect(gestor.consultarTareas()).toHaveLength(0);
    });

    // PRUEBAS NEGATIVAS Y DE LÍMITES

    it('CP-05: no debe permitir crear tareas con títulos vacíos', () => {
        expect(() => {
            gestor.crearTarea('   ', 'Descripción de prueba');
        }).toThrow('El título de la tarea es obligatorio');
    });

    it('CP-06: no debe aceptar estados diferentes a los permitidos', () => {
        const tarea = gestor.crearTarea(
            'Revisar informe',
            'Comprobar documento'
        );

        expect(() => {
            gestor.actualizarEstado(tarea.id, 'en proceso');
        }).toThrow('El estado indicado no es válido');
    });

    it('CP-07: no debe actualizar tareas inexistentes', () => {
        expect(() => {
            gestor.actualizarEstado(999, 'completada');
        }).toThrow('No se encontró la tarea indicada');
    });

    it('CP-08: no debe eliminar tareas inexistentes', () => {
        expect(() => {
            gestor.eliminarTarea(999);
        }).toThrow('No se encontró la tarea que desea eliminar');
    });

    // PRUEBA DE RECUPERACIÓN Y PERSISTENCIA

    it('CP-09: debe conservar las tareas después de reiniciar el gestor', () => {
        gestor.crearTarea(
            'Preparar evaluación',
            'Estudiar para el examen'
        );

        const nuevoAlmacenamiento = new AlmacenamientoJSON(rutaArchivo);
        const nuevoGestor = new GestorTareas(nuevoAlmacenamiento);

        const tareasRecuperadas = nuevoGestor.consultarTareas();

        expect(tareasRecuperadas).toHaveLength(1);
        expect(tareasRecuperadas[0].titulo)
            .toBe('Preparar evaluación');
    });
});
