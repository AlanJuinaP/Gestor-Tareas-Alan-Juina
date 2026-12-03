# Informe de validación del Gestor de Tareas

## 1. Dictamen final

Después de realizar las pruebas funcionales y analizar los resultados obtenidos, el sistema Gestor de Tareas recibe el dictamen de **ACEPTABLE CON CONDICIONES**.

La decisión se fundamenta en que los nueve casos de prueba ejecutados fueron aprobados, las operaciones principales funcionan correctamente y se comprobó que la información se conserva mediante el almacenamiento JSON.

Además, la cobertura de instrucciones alcanzó el 85,48 %, superando el criterio mínimo del 80 % establecido para este proyecto. No se registraron defectos críticos abiertos durante la ejecución.

Sin embargo, la cobertura de ramas fue del 77,41 % y el módulo de almacenamiento presentó una cobertura inferior a los demás componentes. Por este motivo, se considera necesario realizar verificaciones adicionales antes de utilizar el sistema en un entorno real.

## 2. Mejoras prioritarias

**Prioridad alta: ampliar las pruebas del almacenamiento JSON.**

Incorporar pruebas para comprobar el comportamiento del sistema cuando el archivo contiene información dañada, está vacío, no existe o presenta problemas de lectura y escritura.

**Prioridad media: aumentar la cobertura de ramas.**

Agregar escenarios que permitan evaluar condiciones que todavía no fueron recorridas, especialmente en las validaciones del gestor y del almacenamiento.

**Prioridad media: fortalecer la validación de los datos.**

Comprobar que la información recuperada desde el archivo JSON tenga una estructura válida y que los datos incorrectos no provoquen comportamientos inesperados.

## 3. Conclusión

El desarrollo y la evaluación del Gestor de Tareas permitieron aplicar diferentes actividades de verificación y validación durante la construcción del sistema. Mediante las pruebas automatizadas se comprobó que las operaciones principales funcionan de acuerdo con los resultados esperados. Los nueve casos ejecutados fueron aprobados y se obtuvo una cobertura de instrucciones del 85,48 %.

Además, la comprobación manual permitió verificar que la información registrada puede almacenarse y recuperarse correctamente mediante el archivo JSON. A pesar de estos resultados favorables, la evaluación también permitió identificar aspectos que todavía pueden mejorarse, principalmente en el almacenamiento y en las condiciones que no fueron cubiertas por las pruebas.

Por lo tanto, el sistema se considera aceptable con condiciones para el alcance evaluado. Antes de utilizarlo en un entorno real, sería conveniente implementar las mejoras propuestas para fortalecer su fiabilidad y ofrecer mayores garantías de funcionamiento.