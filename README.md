# EnOrden

**Aplicación web de gestión de tareas para pequeñas empresas y profesionales autónomos.**

## 1. Descripción del proyecto

EnOrden es una aplicación web desarrollada para **Gestión Ágil**, una empresa ficticia dedicada a la gestión administrativa y documental de pequeñas empresas y trabajadores autónomos.

El proyecto surge de la necesidad de organizar las tareas de trabajo en un único espacio, evitando depender de notas, correos electrónicos y hojas de cálculo independientes.

Cada usuario dispone de su propia cuenta y puede gestionar sus tareas de forma individual.

## 2. Funcionalidades

La aplicación permite:

- Registro de usuarios e inicio y cierre de sesión.
- Acceso protegido a la zona privada.
- Creación, consulta, edición y eliminación de tareas.
- Asignación de categorías y prioridades.
- Gestión de fechas de vencimiento.
- Marcado de tareas como completadas y posibilidad de reabrirlas.
- Búsqueda de tareas.
- Filtros por estado y prioridad.
- Ordenación de tareas.
- Resumen del estado de las tareas.
- Interfaz adaptable a dispositivos móviles y de escritorio.

Cada usuario únicamente puede consultar y gestionar sus propias tareas.

## 3. Tecnologías utilizadas

| Tecnología | Utilización |
|---|---|
| Astro 7 | Framework principal de la aplicación. |
| TypeScript | Tipado y mantenimiento del código. |
| Tailwind CSS 4 | Diseño y estilos de la interfaz. |
| Cloudflare D1 | Base de datos SQLite gestionada en Cloudflare. |
| Drizzle ORM | Consultas y gestión de la base de datos. |
| Better Auth | Registro, autenticación y gestión de sesiones. |
| Cloudflare Workers | Despliegue y ejecución de la aplicación. |
| Git y GitHub | Control de versiones y alojamiento del código. |

### Justificación tecnológica

Se ha elegido Astro por su capacidad para desarrollar aplicaciones web con una estructura sencilla y un buen rendimiento. TypeScript facilita la detección de errores durante el desarrollo y Tailwind CSS permite construir una interfaz adaptable.

Cloudflare D1 proporciona una base de datos compatible con SQLite, mientras que Drizzle ORM facilita el acceso y la gestión de los datos. Better Auth se encarga de la autenticación de usuarios y Cloudflare Workers permite desplegar la aplicación en producción.

## 4. Instalación y ejecución local

### Requisitos previos

- Node.js.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/OlgaPozoGarciaDAW/enorden.git
cd enorden
```

### Instalar dependencias

```bash
npm install
```

### Configurar las variables de entorno

Crear un archivo `.dev.vars` en la raíz del proyecto con las siguientes variables:

```env
BETTER_AUTH_SECRET=tu_secreto
BETTER_AUTH_URL=http://localhost:4321
```

`BETTER_AUTH_SECRET` debe contener un secreto propio y seguro. No debe compartirse ni subirse al repositorio.

### Aplicar las migraciones locales

```bash
npx wrangler d1 migrations apply enorden-db --local
```

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:

`http://localhost:4321`

### Comprobar la compilación

```bash
npm run build
```

## 5. Despliegue en producción

La aplicación está desplegada mediante Cloudflare Workers y utiliza Cloudflare D1 como base de datos.

**URL pública:**

https://enorden.hola-workers-olga.workers.dev

## 6. Estructura del proyecto

```text
enorden/
├── drizzle/              # Migraciones de la base de datos
├── public/               # Recursos estáticos
├── src/
│   ├── db/               # Esquema y conexión con D1
│   ├── pages/             # Páginas y endpoints API
│   └── auth.ts            # Configuración de Better Auth
├── .dev.vars              # Variables locales (no se sube a Git)
├── astro.config.mjs       # Configuración de Astro
├── drizzle.config.ts      # Configuración de Drizzle
├── wrangler.jsonc         # Configuración de Cloudflare
└── package.json           # Dependencias y scripts
```

## 7. Decisiones y alcance del proyecto

El proyecto se ha centrado en desarrollar una aplicación funcional que cubra las necesidades principales de gestión de tareas.

Se ha priorizado la autenticación, la separación de los datos de cada usuario y las operaciones principales sobre las tareas.

Quedan fuera del alcance de esta versión funcionalidades adicionales como:

- Compartir tareas entre usuarios.
- Asignar tareas a otros trabajadores.
- Notificaciones por correo electrónico.
- Recordatorios automáticos.
- Aplicación móvil nativa.
- Calendario avanzado.

## 8. Autoría

Proyecto desarrollado como trabajo final del ciclo formativo de **Desarrollo de Aplicaciones Web (DAW)**.