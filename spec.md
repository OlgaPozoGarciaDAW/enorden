
# EnOrden - Proyecto final DAW

**Cliente:** Gestión Ágil  
**Tipo de proyecto:** Aplicación web  
**Estado:** Propuesta validada

## 1. Cliente y necesidades

El cliente es una empresa ficticia llamada Gestión Ágil, que se dedica a realizar trabajos administrativos y de gestión de documentos para otras pequeñas empresas y autónomos.

Actualmente, los trabajadores organizan sus tareas utilizando notas, correos electrónicos y hojas de cálculo. Esto hace que a veces les cueste saber qué tareas tienen pendientes, cuáles han terminado y cuáles son más importantes.

Por eso, necesitan una aplicación web donde puedan tener todas sus tareas organizadas en un mismo sitio. Cada trabajador podrá entrar con su propia cuenta y gestionar sus tareas, pudiendo añadir otras nuevas, modificarlas, eliminarlas y marcar las que ya estén terminadas.

## 2. Tipo de proyecto

El proyecto será una aplicación web, ya que los usuarios podrán interactuar con ella y guardar sus propios datos.

Cada usuario tendrá que registrarse e iniciar sesión para poder acceder a sus tareas. La idea es que sea una aplicación fácil de utilizar y que ayude a organizar mejor el trabajo diario.

## 3. Tecnologías

- Astro: para desarrollar el frontend.
- Tailwind CSS: para diseñar la interfaz.
- SQLite: para almacenar los datos.
- Drizzle ORM: para gestionar la base de datos.
- Better Auth: para gestionar el registro y el inicio de sesión.
- GitHub: para guardar el proyecto y controlar los cambios.
- Cloudflare: para publicar la aplicación.

He elegido estas tecnologías porque son herramientas que hemos utilizado durante el curso y considero que son adecuadas para desarrollar este proyecto.

## 4. Modelo de datos

### Usuario (User)

Campos:
- id
- name
- email
- emailVerified
- createdAt

Cada usuario podrá tener varias tareas, pero solamente podrá acceder a las suyas.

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

### Categoría (Category)

Campos:
- id
- name

Una categoría podrá tener varias tareas. Algunas categorías podrían ser trabajo, personal o estudios.

## 5. Funcionalidades

### MVP imprescindible

- Registro e inicio de sesión.
- Cierre de sesión.
- Crear nuevas tareas.
- Consultar las tareas propias.
- Modificar tareas.
- Eliminar tareas.
- Marcar tareas como pendientes o completadas.
- Elegir una prioridad para cada tarea.
- Organizar tareas por categorías.
- Evitar que un usuario pueda acceder a las tareas de otra persona.
- Validar los formularios.
- Mostrar mensajes de error y confirmación.
- Adaptar la aplicación a ordenador y móvil.

### Deseable

- Filtrar tareas por estado.
- Filtrar por prioridad.
- Buscar tareas por título.
- Ordenar las tareas por fecha de vencimiento.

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
- Configurar la base de datos con Drizzle y SQLite.
- Integrar Better Auth.
- Preparar el README inicial.

### Hito 3 - Desarrollo de la aplicación

- Implementar el registro y el inicio de sesión.
- Desarrollar la pantalla principal.
- Implementar la creación, consulta, edición y eliminación de tareas.
- Añadir estados, prioridades y categorías.
- Proteger los datos de cada usuario.
- Añadir validaciones y gestión de errores.
- Comprobar que todas las funciones funcionan correctamente.

### Hito 4 - Revisión y entrega

- Revisar y corregir errores.
- Mejorar el diseño.
- Publicar la aplicación en Cloudflare.
- Comprobar el funcionamiento en producción.
- Completar el README.
- Actualizar la documentación.
- Preparar la demostración para la defensa.

**Fecha de entrega final: 18 de diciembre de 2026.**
