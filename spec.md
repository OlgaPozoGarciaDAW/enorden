# Especificación del proyecto — EnOrden

## 1. Identificación del proyecto

**Nombre:** EnOrden  
**Cliente:** Gestión Ágil (empresa ficticia).  
**Tipo de proyecto:** Aplicación web de gestión de tareas.

### Descripción del cliente y necesidad

Gestión Ágil es una empresa ficticia dedicada a la gestión administrativa y documental de pequeñas empresas y trabajadores autónomos.

Sus trabajadores necesitan organizar las tareas del día a día sin depender de notas, correos electrónicos y hojas de cálculo independientes.

EnOrden nace para ofrecer un espacio centralizado donde cada usuario pueda organizar y consultar sus propias tareas.

## 2. Objetivos del proyecto

Desarrollar una aplicación web que permita:

- Registrar usuarios e iniciar y cerrar sesión.
- Gestionar tareas de forma individual.
- Crear, consultar, editar y eliminar tareas.
- Clasificar tareas mediante categorías y prioridades.
- Establecer fechas de vencimiento.
- Controlar el estado de las tareas.
- Buscar, filtrar y ordenar tareas.
- Consultar indicadores de resumen.
- Acceder desde dispositivos móviles y de escritorio.

## 3. Tecnologías utilizadas

| Tecnología | Finalidad |
|---|---|
| Astro 7 | Framework principal de la aplicación. |
| TypeScript | Tipado y mantenimiento del código. |
| Tailwind CSS 4 | Diseño y estilos. |
| Cloudflare D1 | Base de datos SQLite. |
| Drizzle ORM | Acceso y gestión de datos. |
| Better Auth | Autenticación y gestión de sesiones. |
| Cloudflare Workers | Despliegue de la aplicación. |
| Git y GitHub | Control de versiones y repositorio. |

### Justificación tecnológica

Se ha elegido Astro por su estructura sencilla y su capacidad para desarrollar aplicaciones web con buen rendimiento.

TypeScript permite trabajar con tipos y detectar errores durante el desarrollo. Tailwind CSS facilita la creación de una interfaz adaptable.

Cloudflare D1 proporciona una base de datos compatible con SQLite. Drizzle ORM facilita las consultas y la interacción con la base de datos. Better Auth permite implementar el registro, el inicio de sesión y la gestión de sesiones.

Finalmente, Cloudflare Workers permite publicar la aplicación en producción.

## 4. Modelo de datos

La aplicación utiliza las siguientes entidades principales:

### User
Representa a los usuarios registrados.

Se utilizan también las tablas auxiliares de Better Auth para gestionar cuentas, sesiones y verificaciones.

### Task
Representa las tareas creadas por los usuarios.

Campos principales:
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

### Category
Representa las categorías disponibles para clasificar las tareas.

Campos principales:
- id
- name

### Relaciones

- Un usuario puede tener muchas tareas.
- Cada tarea pertenece a un usuario.
- Una categoría puede estar asociada a muchas tareas.
- Cada tarea puede estar asociada a una categoría.

## 5. Alcance del proyecto

La propuesta inicial fue validada por el profesor sin solicitar cambios ni recortes.

### Funcionalidades principales (MVP)

- Registro e inicio de sesión.
- Cierre de sesión.
- Protección de las páginas privadas.
- Creación, consulta, edición y eliminación de tareas.
- Gestión de estados y prioridades.
- Clasificación por categorías.
- Fechas de vencimiento.
- Separación de tareas por usuario.
- Validación de formularios.
- Gestión de errores y confirmaciones.
- Diseño adaptable a dispositivos móviles.

### Funcionalidades adicionales

- Búsqueda de tareas por título.
- Filtros por estado y prioridad.
- Ordenación de tareas.
- Indicadores de resumen.

### Funcionalidades fuera del alcance

- Compartir tareas entre usuarios.
- Asignar tareas a otros trabajadores.
- Notificaciones por correo electrónico.
- Recordatorios automáticos.
- Aplicación móvil nativa.
- Calendario avanzado.
- Recuperación de contraseña mediante correo electrónico.

## 6. Planificación por hitos

### Hito 1 — Análisis y especificación

- Identificación del cliente y sus necesidades.
- Definición del tipo de proyecto.
- Selección y justificación de tecnologías.
- Diseño del modelo de datos.
- Definición del MVP y del alcance.
- Validación de la propuesta por el profesor.

**Estado:** Completado. Propuesta aprobada sin cambios ni recortes.

### Hito 2 — Preparación del proyecto

- Creación del repositorio en GitHub.
- Inicialización del proyecto Astro.
- Instalación de dependencias.
- Preparación de la estructura de carpetas.
- Configuración de Cloudflare D1 y Drizzle ORM.
- Integración de Better Auth.
- Preparación del README inicial.

**Estado:** Completado.

### Hito 3 — Desarrollo de la aplicación

- Implementación del registro y el inicio de sesión.
- Desarrollo de la pantalla principal.
- Implementación de las operaciones CRUD de tareas.
- Incorporación de estados, prioridades y categorías.
- Protección de los datos de cada usuario.
- Validaciones y gestión de errores.
- Filtros, búsqueda y ordenación.
- Indicadores de resumen.
- Adaptación a dispositivos móviles.
- Comprobación de las funcionalidades.

**Estado:** Completado.

### Hito 4 — Revisión y entrega

- Revisión y corrección de posibles errores.
- Mejora de los detalles del diseño.
- Despliegue de la aplicación en producción.
- Revisión de la documentación.
- Preparación de la demo y defensa del proyecto.

**Estado:** Aplicación desplegada y funcional. Documentación revisada. Preparación de la defensa pendiente.

## 7. Estado actual del proyecto

EnOrden dispone de una versión funcional desplegada en Cloudflare Workers.

La aplicación permite registrar e iniciar sesión, gestionar tareas, clasificarlas, establecer prioridades y fechas, realizar búsquedas y filtros y consultar resúmenes.

Se ha comprobado el funcionamiento de las operaciones principales y la separación de tareas entre usuarios.

### URL de producción

https://enorden.hola-workers-olga.workers.dev

### Repositorio

https://github.com/OlgaPozoGarciaDAW/enorden.git

## 8. Entrega y defensa

La entrega final incluye:

- Aplicación desplegada y accesible públicamente.
- Repositorio completo en GitHub.
- Especificación final del proyecto.
- README con descripción, tecnologías, decisiones técnicas e instrucciones de instalación.
- Demostración individual de 10 minutos sobre la aplicación en producción.
- Explicación de las decisiones técnicas y del código desarrollado.