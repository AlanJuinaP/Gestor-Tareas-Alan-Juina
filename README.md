# Gestor de Tareas

Sistema de gestión de tareas desarrollado en JavaScript con Node.js como parte de la actividad de la Unidad 4 de Verificación y Validación de Software.

## 1. Descripción del proyecto

El proyecto permite administrar tareas mediante operaciones básicas de creación, consulta, actualización de estado y eliminación. La información se almacena en un archivo JSON para conservar los registros cuando se vuelve a iniciar el gestor.

## 2. Funcionalidades

- Crear tareas con título y descripción.
- Consultar las tareas registradas.
- Actualizar el estado de una tarea entre pendiente y completada.
- Eliminar tareas existentes.
- Guardar y recuperar información mediante un archivo JSON.
- Validar entradas y controlar errores.

## 3. Tecnologías utilizadas

- JavaScript.
- Node.js.
- Vitest para pruebas automatizadas.
- V8 para medición de cobertura.
- JSON para almacenamiento de información.
- Git y GitHub para el control de versiones.

## 4. Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js instalado.
- npm incluido con Node.js.
- Visual Studio Code u otro editor de código.

## 5. Instalación

Clonar el repositorio:

```bash
git clone https://github.com/AlanJuinaP/Gestor-Tareas-Alan-Juina.git
```

Ingresar a la carpeta:

```bash
cd Gestor-Tareas-Alan-Juina
```

Instalar las dependencias:

```bash
npm install
```

## 6. Ejecución de pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm run test:run
```

Para ejecutar las pruebas y generar el informe de cobertura:

```bash
npx vitest run --coverage
```

**Nota:** El proyecto implementa la lógica del gestor mediante módulos JavaScript. Las operaciones pueden utilizarse importando la clase `GestorTareas` y el módulo `AlmacenamientoJSON` desde los archivos correspondientes.

## 7. Estructura del proyecto

```text
Gestor-Tareas/
├── src/
│   ├── tarea.js
│   ├── gestor.js
│   └── almacenamiento.js
├── tests/
│   └── gestor.test.js
├── docs/
│   ├── matriz-calidad.md
│   ├── plan-pruebas.md
│   ├── casos-de-prueba.md
│   └── informe-validacion.md
├── data/
│   └── tareas.json
├── evidencias/
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 8. Resultados de validación

En la ejecución inicial se obtuvieron los siguientes resultados:

- Casos de prueba ejecutados: 9.
- Casos aprobados: 9.
- Casos fallidos: 0.
- Cobertura de instrucciones: 85,48 %.
- Cobertura de funciones: 100 %.
- Cobertura de ramas: 77,41 %.

El dictamen final de la evaluación fue **aceptable con condiciones**, debido a que se identificaron oportunidades de mejora en las pruebas del almacenamiento JSON y en la cobertura de ramas.

## 9. Autoría

Proyecto académico desarrollado para la asignatura Verificación y Validación de Software.