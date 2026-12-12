# EnOrden

**EnOrden** es una aplicación web de gestión de tareas desarrollada como proyecto final del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).

Su objetivo es facilitar la organización del trabajo personal mediante una interfaz sencilla, intuitiva y adaptable a diferentes dispositivos.

**Aplicación publicada:** https://enorden.hola-workers-olga.workers.dev

**Repositorio:** https://github.com/OlgaPozoGarciaDAW/enorden

## Tecnologías utilizadas

- **Astro 7:** framework para el desarrollo de la aplicación.
- **TypeScript:** lenguaje utilizado para implementar la lógica.
- **Tailwind CSS 4:** estilos y diseño responsive.
- **Cloudflare Workers:** entorno de ejecución de la aplicación.
- **Cloudflare D1:** base de datos SQL compatible con SQLite.
- **Drizzle ORM:** gestión de consultas y estructura de la base de datos.
- **Better Auth:** autenticación y gestión de sesiones.

## Funcionalidades

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Protección de páginas privadas.
- Gestión individual de tareas por usuario.
- Creación, edición y eliminación de tareas.
- Cambio de estado entre pendientes y completadas.
- Clasificación por prioridad: baja, media y alta.
- Organización mediante categorías.
- Asignación de fechas límite.
- Búsqueda de tareas por título.
- Filtrado por estado y prioridad.
- Ordenación por fecha de creación y fecha límite.
- Resumen de tareas totales, pendientes y completadas.
- Diseño responsive para escritorio y dispositivos móviles.

## Requisitos previos

Para ejecutar el proyecto en local se necesita:

- Node.js.
- npm.
- Git.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/OlgaPozoGarciaDAW/enorden.git
```

Acceder a la carpeta del proyecto:

```bash
cd enorden
```

Instalar las dependencias:

```bash
npm install
```

## Configuración de variables de entorno

Crear un archivo `.dev.vars` en la raíz del proyecto con las siguientes variables:

```env
BETTER_AUTH_SECRET="TU_SECRETO"
BETTER_AUTH_URL="http://localhost:4321"
```

`BETTER_AUTH_SECRET` debe contener un secreto seguro generado para el entorno local.

**Importante:** el archivo `.dev.vars` contiene información sensible y no debe compartirse ni subirse al repositorio.

## Base de datos

El proyecto utiliza Cloudflare D1 y Drizzle ORM para gestionar la base de datos.

Las migraciones se encuentran en la carpeta `drizzle/`.

Para aplicar las migraciones en el entorno local:

```bash
npx wrangler d1 migrations apply enorden-db --local
```

## Ejecución en local

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:4321

## Compilación

Para generar la versión de producción:

```bash
npm run build
```

Los archivos generados se encuentran en la carpeta `dist/`.

## Despliegue

La aplicación está desplegada mediante **Cloudflare Workers** y utiliza una base de datos **Cloudflare D1**.

La versión publicada está disponible en:

https://enorden.hola-workers-olga.workers.dev

La configuración del despliegue se encuentra en el archivo `wrangler.jsonc`.

Las variables de entorno necesarias para producción se configuran mediante los secretos de Cloudflare Workers.

## Estructura del proyecto

```text
enorden/
├── drizzle/
│   └── Migraciones de la base de datos
├── public/
├── src/
│   ├── db/
│   │   ├── index.ts
│   │   └── schema.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   └── tareas/
│   │   ├── login.astro
│   │   ├── registro.astro
│   │   ├── tareas.astro
│   │   └── index.astro
│   ├── styles/
│   └── auth.ts
├── astro.config.mjs
├── drizzle.config.ts
├── wrangler.jsonc
├── package.json
└── README.md
```

## Autoría

Proyecto desarrollado como trabajo final del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).

**EnOrden — Organiza tu día, simplifica tu trabajo.**