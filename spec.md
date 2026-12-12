# EnOrden - Proyecto final DAW

**Cliente:** Gestión Ágil  
**Tipo de proyecto:** Aplicación web  
**Estado:** En desarrollo  
**Fecha de entrega final:** 18 de diciembre de 2026

## 1. Cliente y necesidades

El cliente es una empresa ficticia llamada Gestión Ágil, que se dedica a realizar trabajos administrativos y de gestión de documentos para otras pequeñas empresas y autónomos.

Actualmente, los trabajadores organizan sus tareas utilizando notas, correos electrónicos y hojas de cálculo. Esto hace que a veces les cueste saber qué tareas tienen pendientes, cuáles han terminado y cuáles son más importantes.

Por eso, necesitan una aplicación web donde puedan tener todas sus tareas organizadas en un mismo sitio. Cada trabajador podrá entrar con su propia cuenta y gestionar sus tareas, pudiendo añadir otras nuevas, modificarlas, eliminarlas y marcar las que ya estén terminadas.

## 2. Tipo de proyecto

El proyecto consiste en desarrollar una aplicación web que permita a los usuarios gestionar y organizar sus tareas de forma sencilla.

Cada usuario tendrá que registrarse e iniciar sesión para poder acceder a sus tareas. La aplicación permitirá crear, consultar, modificar y eliminar tareas, así como organizarlas mediante categorías, prioridades y fechas límite.

La aplicación contará con una interfaz sencilla, intuitiva y adaptable a ordenadores y dispositivos móviles.

## 3. Tecnologías

- **Astro 7:** framework utilizado para desarrollar la aplicación.
- **TypeScript:** lenguaje utilizado para implementar la lógica de la aplicación.
- **Tailwind CSS 4:** herramienta utilizada para diseñar la interfaz y adaptarla a diferentes dispositivos.
- **Cloudflare D1:** base de datos SQL compatible con SQLite para almacenar la información.
- **Drizzle ORM:** herramienta utilizada para gestionar las consultas y el esquema de la base de datos.
- **Better Auth:** sistema utilizado para gestionar el registro, el inicio de sesión y las sesiones de los usuarios.
- **Cloudflare Workers:** entorno de ejecución para la aplicación.
- **Git y GitHub:** herramientas utilizadas para el control de versiones y el almacenamiento del código.

He elegido estas tecnologías porque son herramientas adecuadas para desarrollar una aplicación web moderna y permiten trabajar con tecnologías utilizadas durante el ciclo formativo.

## 4. Modelo de datos

### Usuario (User)

Campos principales:
- id
- name
- email
- emailVerified
- image
- createdAt
- updatedAt

La autenticación también utiliza las tablas auxiliares de sesiones, cuentas y verificaciones gestionadas por Better Auth.

Cada usuario podrá tener varias tareas, pero solamente podrá consultar y gestionar las suyas.

### Tarea (Task)

Campos:
- id
- title
- description
- status
- priority
- dueDate
- createdAt
- updatedAt
- userId
- categoryId

Cada tarea estará asociada a un usuario y podrá pertenecer a una categoría.

El estado de una tarea podrá ser pendiente o completada. La prioridad podrá ser baja, media o alta.

### Categoría (Category)

Campos:
- id
- name

Una categoría podrá estar asociada a varias tareas. Algunas categorías iniciales son Trabajo, Personal, Estudios y Otros.

## 5. Funcionalidades

### MVP imprescindible

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Protección de las páginas privadas.
- Crear nuevas tareas.
- Consultar las tareas propias.
- Modificar tareas.
- Eliminar tareas.
- Marcar tareas como pendientes o completadas.
- Elegir una prioridad para cada tarea.
- Organizar tareas por categorías.
- Asignar fechas límite.
- Evitar que un usuario pueda acceder a las tareas de otra persona.
- Validar los datos de los formularios.
- Mostrar mensajes de error y confirmación.
- Adaptar la aplicación a ordenadores y dispositivos móviles.

### Funcionalidades deseables

- Filtrar tareas por estado.
- Filtrar tareas por prioridad.
- Buscar tareas por título.
- Ordenar las tareas por fecha de creación y fecha límite.
- Mostrar un resumen con el número de tareas totales, pendientes y completadas.

### Estado de desarrollo

Las funcionalidades principales del MVP y las funcionalidades deseables indicadas se encuentran implementadas y se han probado durante el desarrollo local.

Queda pendiente completar las comprobaciones finales, revisar la documentación y realizar el despliegue y las pruebas en producción.

### Fuera de alcance

- Compartir tareas con otros usuarios.
- Asignar tareas a otros trabajadores.
- Enviar notificaciones por correo electrónico.
- Crear recordatorios automáticos.
- Desarrollar una aplicación para móviles.
- Añadir un calendario avanzado.
- Recuperar contraseñas mediante correo electrónico.

## 6. Plan personal

### Hito 2 - Preparación del proyecto

- Crear el repositorio en GitHub.
- Inicializar el proyecto Astro.
- Instalar las dependencias necesarias.
- Preparar la estructura de carpetas.
- Configurar Cloudflare D1 y Drizzle ORM.
- Integrar Better Auth.
- Preparar el README inicial.

### Hito 3 - Desarrollo de la aplicación

- Implementar el registro y el inicio de sesión.
- Desarrollar la pantalla principal.
- Implementar la creación, consulta, edición y eliminación de tareas.
- Añadir estados, prioridades y categorías.
- Proteger los datos de cada usuario.
- Añadir validaciones y gestión de errores.
- Implementar filtros, búsqueda y ordenación.
- Crear indicadores de resumen de tareas.
- Adaptar el diseño a dispositivos móviles.
- Comprobar el funcionamiento de las funcionalidades.

### Hito 4 - Revisión y entrega

- Revisar y corregir posibles errores.
- Mejorar los detalles del diseño