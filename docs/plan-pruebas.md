# Plan de pruebas del gestor de tareas

## 1. Objetivo

El objetivo de este plan es establecer cómo se comprobará el funcionamiento del gestor de tareas, identificando posibles errores antes de considerar que la aplicación está lista para su entrega.

Las pruebas estarán enfocadas en verificar que las operaciones principales se ejecuten correctamente, que los datos se almacenen de forma adecuada y que el sistema responda de manera controlada cuando se ingresen datos incorrectos.

Para organizar este proceso se tomarán como referencia los principios de documentación y ejecución de pruebas de la norma ISO/IEC/IEEE 29119.

## 2. Alcance de las pruebas

La evaluación comprenderá las siguientes funcionalidades:

- Creación de tareas.
- Consulta de tareas registradas.
- Actualización del estado de una tarea.
- Eliminación de tareas.
- Almacenamiento y recuperación de información mediante JSON.
- Validación de datos ingresados.
- Manejo de errores ante operaciones no permitidas.

También se revisará que el código esté organizado en módulos para facilitar su comprensión y mantenimiento.

## 3. Ambiente de pruebas

Las pruebas se realizarán en un equipo local utilizando las siguientes herramientas:

| Elemento | Herramienta |
|---|---|
| Sistema de desarrollo | Windows |
| Editor de código | Visual Studio Code |
| Entorno de ejecución | Node.js |
| Gestor de paquetes | npm |
| Lenguaje | JavaScript |
| Framework de pruebas | Vitest |
| Almacenamiento | Archivo JSON |
| Control de versiones | Git y GitHub |

Las pruebas automatizadas se ejecutarán desde la terminal de Visual Studio Code mediante los comandos configurados en el proyecto.

## 4. Tipos de pruebas

Se utilizarán diferentes tipos de pruebas para evaluar el comportamiento del sistema:

**Pruebas funcionales:** permitirán comprobar que las operaciones de creación, consulta, actualización y eliminación produzcan los resultados esperados.

**Pruebas negativas:** comprobarán cómo responde el sistema cuando recibe información incompleta, incorrecta o cuando se intenta operar sobre una tarea inexistente.

**Pruebas de límites:** permitirán evaluar situaciones como títulos vacíos, identificadores inválidos o datos que no cumplen las condiciones establecidas.

**Pruebas de persistencia y recuperación:** verificarán que las tareas se guarden en el archivo JSON y puedan recuperarse correctamente al iniciar nuevamente el sistema.

## 5. Riesgos durante las pruebas

| Riesgo | Posible efecto | Acción preventiva |
|---|---|---|
| Datos incorrectos | Resultados inesperados. | Utilizar diferentes entradas válidas e inválidas. |
| Problemas con el archivo JSON | Pérdida o lectura incorrecta de información. | Comprobar los procesos de lectura y escritura. |
| Identificadores inexistentes | Actualizaciones o eliminaciones incorrectas. | Verificar la existencia de cada tarea. |
| Fallos en las pruebas automatizadas | Dificultad para identificar errores. | Revisar los resultados y repetir las pruebas cuando sea necesario. |

## 6. Responsables

El desarrollo, la ejecución de las pruebas, el registro de resultados y la documentación estarán a cargo del estudiante responsable del proyecto.

Se utilizarán pruebas automatizadas y comprobaciones manuales para verificar el comportamiento del gestor de tareas.

## 7. Criterios de aceptación

Para considerar satisfactoria la evaluación se utilizarán los siguientes criterios:

- Las cuatro operaciones principales deben funcionar correctamente.
- Se deben diseñar al menos ocho casos de prueba.
- Al menos cinco casos deben ejecutarse de manera automatizada.
- Se espera que al menos el 80 % de los casos ejecutados sean aprobados.
- No deben quedar defectos críticos abiertos.
- La información debe conservarse correctamente en el almacenamiento JSON.
- Los errores deben gestionarse sin provocar interrupciones inesperadas.

Estos criterios se utilizarán como referencia para emitir el dictamen final de calidad.

## 8. Registro de resultados y evidencias

Durante la ejecución se registrarán los resultados de cada caso de prueba, indicando si fue aprobado o rechazado.

También se conservarán capturas de la terminal, resultados de Vitest, archivos JSON y cualquier evidencia que permita comprobar el comportamiento de la aplicación.

Si se encuentra un defecto, se documentará su descripción, los pasos para reproducirlo, el resultado esperado, el resultado obtenido y su nivel de severidad.

Cuando se realicen correcciones, se volverán a ejecutar las pruebas correspondientes para comprobar que el problema haya sido solucionado.

## 9. Reflexión crítica

La planificación de las pruebas permite trabajar de manera más ordenada y evita que la evaluación se limite a comprobar únicamente si la aplicación puede ejecutarse. En este proyecto es importante considerar tanto las operaciones habituales como las situaciones en las que el usuario puede ingresar información incorrecta.

También se debe tener presente que superar las pruebas funcionales no significa que el sistema esté completamente libre de errores. Por ello, se utilizarán diferentes tipos de pruebas y se conservarán evidencias de los resultados, de modo que el dictamen final esté respaldado por comprobaciones reales.

## 10. Resultados y métricas de ejecución

Después de ejecutar los nueve casos de prueba automatizados con Vitest, se obtuvieron los siguientes resultados:

| Indicador | Resultado |
|---|---:|
| Casos diseñados | 9 |
| Casos ejecutados | 9 |
| Casos aprobados | 9 |
| Casos fallidos | 0 |
| Porcentaje de aprobación | 100 % |
| Tasa de ejecución | 100 % |
| Defectos registrados | 0 |
| Defectos críticos abiertos | 0 |

Además de los nueve casos automatizados ejecutados con Vitest, se realizó una comprobación manual adicional de persistencia. En ella se creó una tarea, se verificó su almacenamiento en el archivo data/tareas.json y posteriormente se comprobó su recuperación desde una nueva instancia del gestor. El resultado también fue satisfactorio.

### Cobertura del código

Para complementar los resultados funcionales se utilizó Vitest con el proveedor de cobertura V8. La ejecución presentó los siguientes valores:

| Archivo | Instrucciones | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| almacenamiento.js | 71,42 % | 55,55 % | 100 % | 71,42 % |
| gestor.js | 90,62 % | 85 % | 100 % | 90 % |
| tarea.js | 100 % | 100 % | 100 % | 100 % |
| **Total** | **85,48 %** | **77,41 %** | **100 %** | **85 %** |

### Análisis de resultados

Los resultados muestran que el gestor de tareas cumple satisfactoriamente con los escenarios funcionales evaluados. Las operaciones de creación, consulta, actualización y eliminación respondieron de acuerdo con lo esperado. También se comprobó que la información registrada puede recuperarse después de inicializar nuevamente el gestor.

La cobertura global de instrucciones alcanzó el 85,48 %, mientras que la cobertura de funciones llegó al 100 %. Sin embargo, la cobertura de ramas fue del 77,41 %, lo que demuestra que todavía existen condiciones que no han sido evaluadas completamente. El archivo de almacenamiento JSON presentó la menor cobertura, por lo que representa una oportunidad de mejora.

Es importante señalar que estos porcentajes reflejan únicamente el código recorrido por las pruebas realizadas. No garantizan por sí solos la ausencia de defectos ni permiten afirmar que todos los escenarios posibles fueron validados.

### Reflexión crítica

La medición permitió complementar los resultados de las pruebas funcionales con información más concreta sobre el código ejecutado. Aunque los resultados son favorables, también muestran que no es suficiente obtener un 100 % de pruebas aprobadas, ya que pueden quedar condiciones internas sin comprobar. Considero necesario ampliar las pruebas relacionadas con el almacenamiento para conseguir una evaluación más completa de la fiabilidad del sistema.

## 11. Limitaciones y riesgos residuales

Aunque los nueve casos de prueba fueron aprobados, la evaluación realizada tiene algunas limitaciones. Las pruebas se concentraron principalmente en las operaciones básicas del gestor y no cubrieron todas las situaciones que podrían presentarse durante su utilización.

Entre los riesgos que todavía pueden existir se encuentran:

- **Archivo JSON dañado:** no se han evaluado todos los escenarios relacionados con archivos que contienen información incorrecta o incompleta.
- **Errores de almacenamiento:** podrían presentarse problemas al guardar información por falta de permisos o inconvenientes con el sistema de archivos.
- **Entradas no contempladas:** existen combinaciones de datos que no fueron incluidas en los casos de prueba.
- **Cobertura incompleta:** la cobertura de ramas alcanzó el 77,41 %, por lo que todavía existen condiciones que necesitan una evaluación adicional.

Estos riesgos no significan que el sistema haya presentado fallos durante las pruebas, sino que representan situaciones que todavía requieren mayor verificación.

Como medida de mejora, se recomienda ampliar las pruebas del módulo de almacenamiento, evaluar diferentes entradas inválidas y comprobar el comportamiento del sistema ante errores de lectura y escritura.