
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq, desc } from 'drizzle-orm';
import { createAuth } from '../../auth';
import { getDb } from '../../db';
import { task, category } from '../../db/schema';

const categoriasIniciales = [
  'Trabajo',
  'Personal',
  'Estudios',
  'Otros',
];

// OBTENER TAREAS Y CATEGORÍAS
export const GET: APIRoute = async ({ request }) => {
  const auth = createAuth(env);
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return new Response(
      JSON.stringify({ error: 'No autorizado' }),
      { status: 401 },
    );
  }

  const db = getDb(env);

  // Crear las categorías iniciales si todavía no existen
  for (const nombre of categoriasIniciales) {
    await db
      .insert(category)
      .values({ name: nombre })
      .onConflictDoNothing();
  }

  // Obtener únicamente las tareas del usuario conectado
  const tareas = await db
    .select({
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
      categoryId: task.categoryId,
    })
    .from(task)
    .where(eq(task.userId, session.user.id))
    .orderBy(desc(task.createdAt));

  // Obtener categorías
  const categorias = await db
    .select()
    .from(category);

  return new Response(
    JSON.stringify({ tareas, categorias }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
};

// CREAR UNA TAREA
export const POST: APIRoute = async ({ request }) => {
  const auth = createAuth(env);
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return new Response(
      JSON.stringify({ error: 'No autorizado' }),
      { status: 401 },
    );
  }

  try {
    const body = await request.json() as {
      title?: string;
      description?: string;
      priority?: string;
      dueDate?: string;
      categoryId?: number | null;
    };

    const title = body.title?.trim();

    if (!title) {
      return new Response(
        JSON.stringify({ error: 'El título es obligatorio' }),
        { status: 400 },
      );
    }

    const priority = ['low', 'medium', 'high'].includes(
      body.priority || '',
    )
      ? body.priority as 'low' | 'medium' | 'high'
      : 'medium';

    const db = getDb(env);
    const now = new Date();

    const datosTarea: typeof task.$inferInsert = {
      title,
      description: body.description?.trim() || null,
      priority,
      dueDate: body.dueDate || null,
      categoryId: body.categoryId || null,
      status: 'pending',
      userId: session.user.id,
      createdAt: now,
      updatedAt: now,
    };

    const [nuevaTarea] = await db
      .insert(task)
      .values(datosTarea)
      .returning();

    return new Response(
      JSON.stringify(nuevaTarea),
      {
        status: 201,
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'No se pudo crear la tarea' }),
      { status: 400 },
    );
  }
};
