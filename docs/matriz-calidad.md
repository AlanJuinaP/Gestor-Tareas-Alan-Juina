# Matriz de calidad y trazabilidad

## 1. Usuarios del sistema

El gestor de tareas está dirigido a personas que necesitan organizar sus actividades de manera sencilla. El usuario podrá registrar nuevas tareas, consultar las actividades existentes, actualizar su estado y eliminar aquellas que ya no necesite.

El sistema será utilizado desde un entorno local mediante Node.js, por lo que no requiere conexión a internet ni registro de cuentas.

## 2. Funciones principales

El sistema contará con las siguientes funcionalidades:

- **RF-01. Crear tareas:** permitir registrar una tarea con título y descripción.
- **RF-02. Consultar tareas:** mostrar las tareas almacenadas.
- **RF-03. Actualizar estado:** permitir cambiar el estado de una tarea entre pendiente y completada.
- **RF-04. Eliminar tareas:** permitir eliminar una tarea existente.
- **RF-05. Persistencia de datos:** guardar la información en un archivo JSON para conservarla después de cerrar la aplicación.
- **RF-06. Validación de entradas:** comprobar que los datos ingresados sean correctos y evitar operaciones con información inválida.

## 3. Riesgos identificados

| Código | Riesgo | Consecuencia | Medida preventiva |
|---|---|---|---|
| R-01 | Ingreso de datos vacíos o incorrectos. | Registro de tareas inválidas. | Implementar validaciones. |
| R-02 | Pérdida o corrupción del archivo JSON. | Pérdida de información. | Controlar errores de lectura y escritura. |
| R-03 | Actualizar o eliminar una tarea inexistente. | Operaciones incorrectas. | Verificar la existencia del identificador. |
| R-04 | Errores durante la ejecución. | Interrupción del sistema. | Implementar manejo de excepciones. |

## 4. Atributos de calidad seleccionados según ISO/IEC 25010

Para evaluar el producto se seleccionaron tres características del modelo de calidad:

**Adecuación funcional:** permite comprobar que el sistema proporcione las funciones necesarias y que estas cumplan con los resultados esperados.

**Fiabilidad:** permite evaluar si la aplicación conserva correctamente la información y puede recuperarse ante situaciones como la ausencia del archivo de almacenamiento.

**Capacidad de mantenimiento:** permite valorar si el código está organizado en módulos, facilita su comprensión y permite realizar modificaciones sin afectar innecesariamente otras funcionalidades.

## 5. Matriz de calidad y trazabilidad

| Necesidad | Atributo | Requisito | Métrica / criterio de aceptación | Método de prueba | Evidencia | Decisión |
|---|---|---|---|---|---|---|
| Registrar actividades correctamente. | Adecuación funcional | RF-01 | El 100 % de las pruebas válidas de creación deben generar una tarea con los datos correspondientes. | Prueba funcional positiva. | Resultado de pruebas automatizadas. | Pendiente. |
| Consultar las actividades registradas. | Adecuación funcional | RF-02 | El sistema debe mostrar todas las tareas existentes. | Prueba funcional de consulta. | Captura de ejecución y resultados de pruebas. | Pendiente. |
| Modificar el estado de una actividad. | Adecuación funcional | RF-03 | El estado debe cambiar correctamente entre pendiente y completada. | Prueba funcional de actualización. | Resultado de pruebas automatizadas. | Pendiente. |
| Eliminar actividades innecesarias. | Adecuación funcional | RF-04 | La tarea eliminada no debe aparecer en consultas posteriores. | Prueba funcional de eliminación. | Resultado de pruebas automatizadas. | Pendiente. |
| Conservar la información registrada. | Fiabilidad | RF-05 | El 100 % de las tareas guardadas correctamente debe mantenerse disponible después de reiniciar la aplicación. | Prueba de persistencia y recuperación. | Archivo JSON antes y después de reiniciar. | Pendiente. |
| Evitar registros y operaciones incorrectas. | Fiabilidad | RF-06 | El 100 % de los datos inválidos contemplados en los casos de prueba debe ser rechazado sin provocar interrupciones inesperadas. | Pruebas negativas y de límites. | Resultados de pruebas automatizadas. | Pendiente. |
| Facilitar futuras modificaciones. | Capacidad de mantenimiento | Organización modular del código. | Las responsabilidades de gestión, almacenamiento y representación de las tareas deben estar separadas en módulos. | Revisión de estructura y código fuente. | Archivos del directorio src/. | Pendiente. |

## 6. Criterios de aceptación definidos antes de las pruebas

Antes de ejecutar las pruebas se establecen los siguientes criterios para determinar si el producto cumple con las condiciones mínimas de calidad:

- Las cuatro operaciones básicas (crear, consultar, actualizar y eliminar) deben estar implementadas y funcionar correctamente.
- Se debe alcanzar el 100 % de cobertura de las operaciones básicas mediante casos de prueba.
- Al menos el 80 % del total de casos de prueba debe aprobarse.
- No deben existir defectos críticos abiertos al momento de emitir el dictamen.
- Los datos deben conservarse correctamente mediante el archivo JSON.
- Las entradas inválidas deben rechazarse y generar mensajes de error controlados.
- La estructura del proyecto debe mantener separadas las responsabilidades de sus módulos.

Estos criterios se establecen como umbrales de evaluación para el proyecto académico. No representan porcentajes obligatorios establecidos por las normas ISO, sino condiciones definidas para esta auditoría.

## 7. Reflexión crítica

La definición de los atributos de calidad permite evaluar el sistema desde diferentes perspectivas y no únicamente comprobar que sus funciones principales estén disponibles. Una aplicación puede permitir registrar y consultar tareas, pero presentar problemas cuando se ingresan datos incorrectos o cuando se intenta recuperar información almacenada.

Por esta razón, se consideró importante incluir la fiabilidad y la capacidad de mantenimiento junto con la adecuación funcional. También se establecieron criterios de aceptación antes de realizar las pruebas, con el propósito de evitar decisiones basadas únicamente en apreciaciones personales. De esta manera, la evaluación contará con condiciones medibles y evidencias que permitan justificar el resultado final.