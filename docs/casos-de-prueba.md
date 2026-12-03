# Registro de casos de prueba

## 1. Objetivo

Documentar las pruebas realizadas al sistema Gestor de Tareas, verificando que sus funciones principales trabajen correctamente y que el sistema responda de forma controlada ante datos inválidos o situaciones inesperadas.

## 2. Resultados de los casos de prueba

| Código | Datos de entrada / acción | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| CP-01 | Crear una tarea con título y descripción válidos. | La tarea se registra con un identificador y estado pendiente. | La tarea se creó correctamente. | Aprobado |
| CP-02 | Registrar dos tareas y consultar la lista. | El sistema muestra las dos tareas registradas. | Se recuperaron las dos tareas. | Aprobado |
| CP-03 | Cambiar el estado de una tarea a completada. | El estado se actualiza correctamente. | El estado cambió a completada. | Aprobado |
| CP-04 | Eliminar una tarea existente. | La tarea desaparece de la lista. | La tarea fue eliminada correctamente. | Aprobado |
| CP-05 | Crear una tarea con un título compuesto únicamente por espacios. | El sistema rechaza el registro y muestra un error controlado. | Se rechazó el título vacío. | Aprobado |
| CP-06 | Actualizar una tarea utilizando el estado no permitido "en proceso". | El sistema rechaza el estado indicado. | Se generó el error esperado. | Aprobado |
| CP-07 | Actualizar el estado de una tarea con identificador inexistente (999). | El sistema informa que no encontró la tarea. | Se generó el error esperado. | Aprobado |
| CP-08 | Eliminar una tarea con identificador inexistente (999). | El sistema informa que no encontró la tarea. | Se generó el error esperado. | Aprobado |
| CP-09 | Crear una tarea, inicializar nuevamente el gestor y consultar los datos. | La tarea debe conservarse después de reiniciar el gestor. | La tarea se recuperó desde el archivo JSON. | Aprobado |

## 3. Resumen de ejecución

- Total de casos diseñados: 9.
- Casos positivos: 4.
- Casos negativos y de límites: 4.
- Casos de recuperación y persistencia: 1.
- Casos automatizados: 9.
- Casos aprobados: 9.
- Casos fallidos: 0.

## 4. Observaciones

Durante la ejecución inicial, los nueve casos de prueba finalizaron satisfactoriamente. Se verificaron las operaciones de creación, consulta, actualización y eliminación, además del rechazo de entradas inválidas y la recuperación de información almacenada en formato JSON.

No se registraron defectos durante esta ejecución. Sin embargo, estos resultados corresponden únicamente a los escenarios contemplados en las pruebas y no significan que el sistema esté libre de cualquier posible error.

## 5. Reflexión crítica

La documentación de los casos de prueba permitió organizar de mejor manera las verificaciones realizadas y relacionar cada escenario con el comportamiento esperado del sistema. También fue importante incluir pruebas negativas, porque no basta con comprobar que el programa funciona cuando recibe datos correctos; es necesario revisar cómo responde cuando el usuario comete errores. Como siguiente paso, sería conveniente ampliar las pruebas para cubrir situaciones adicionales relacionadas con el archivo de almacenamiento y la recuperación ante posibles fallos.

## 6. Registro de defectos

Durante la ejecución de los nueve casos de prueba no se identificaron defectos funcionales. Todas las operaciones evaluadas presentaron el comportamiento esperado y los errores provocados mediante entradas inválidas fueron controlados por el sistema.

| Identificador | Descripción del defecto | Severidad | Estado |
|---|---|---|---|
| No aplica | No se registraron defectos durante la ejecución inicial. | No aplica | Sin defectos registrados |

Aunque no se reportaron defectos, se reconoce que las pruebas realizadas cubren escenarios específicos y que todavía pueden existir situaciones no evaluadas.

## 7. Verificación manual de persistencia JSON

Además de las pruebas automatizadas, se realizó una comprobación manual del almacenamiento de información. Primero se creó una tarea utilizando el módulo principal del sistema y se verificó que sus datos quedaran registrados en el archivo `data/tareas.json`.

Posteriormente, se inició una nueva instancia del gestor de tareas y se comprobó que la información guardada se recuperara correctamente. La tarea conservó su identificador, título, descripción, estado y fecha de creación.

**Resultado:** Prueba aprobada. El sistema guardó y recuperó correctamente la información mediante el archivo JSON.

**Observación:** Una vez terminada la comprobación, el archivo se dejó nuevamente vacío para mantener limpio el proyecto.