
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createAuth } from '../../../auth';
import { getDb } from '../../../db';
import { task } from '../../../db/schema';

async function obtenerUsuario(request: Request) {
  const auth = createAuth(env);
  return auth.api.getSession({ headers: request.headers });
}

// ACTUALIZAR TAREA
export const PATCH: APIRoute = async ({ request, params }) => {
  const session = await obtenerUsuario(request);

  if (!session) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), {
      status: 401,
    });
  }

  const id = Number(params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return new Response(JSON.stringify({ error: 'Identificador inválido' }), {
      status: 400,
    });
  }

  try {
    const body = await request.json() as {
      title?: string;
      description?: string | null;
      status?: string;
      priority?: string;
      dueDate?: string | null;
      categoryId?: number | null;
    };

    const cambios: Partial<typeof task.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (body.title !== undefined) {
      if (!body.title.trim()) {
        return new Response(JSON.stringify({
          error: 'El título es obligatorio',
        }), { status: 400 });
      }

      cambios.title = body.title.trim();
    }

    if (body.description !== undefined) {
      cambios.description = body.description?.trim() || null;
    }

    if (body.status !== undefined) {
      if (!['pending', 'completed'].includes(body.status)) {
        return new Response(JSON.stringify({ error: 'Estado inválido' }), {
          status: 400,
        });
      }

      cambios.status = body.status as 'pending' | 'completed';
    }

    if (body.priority !== undefined) {
      if (!['low', 'medium', 'high'].includes(body.priority)) {
        return new Response(JSON.stringify({ error: 'Prioridad inválida' }), {
          status: 400,
        });
      }

      cambios.priority = body.priority as 'low' | 'medium' | 'high';
    }

    if (body.dueDate !== undefined) {
      cambios.dueDate = body.dueDate || null;
    }

    if (body.categoryId !== undefined) {
      cambios.categoryId = body.categoryId || null;
    }

    const db = getDb(env);

    const resultado = await db.update(task)
      .set(cambios)
      .where(and(
        eq(task.id, id),
        eq(task.userId, session.user.id),
      ))
      .returning();

    if (resultado.length === 0) {
      return new Response(JSON.stringify({
        error: 'Tarea no encontrada',
      }), { status: 404 });
    }

    return new Response(JSON.stringify(resultado[0]), {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('ERROR AL ACTUALIZAR TAREA:', error);

    return new Response(JSON.stringify({
      error: 'No se pudo actualizar la tarea',
    }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// ELIMINAR TAREA
export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await obtenerUsuario(request);

  if (!session) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), {
      status: 401,
    });
  }

  const id = Number(params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return new Response(JSON.stringify({ error: 'Identificador inválido' }), {
      status: 400,
    });
  }

  const db = getDb(env);

  const resultado = await db.delete(task)
    .where(and(
      eq(task.id, id),
      eq(task.userId, session.user.id),
    ))
    .returning({ id: task.id });

  if (resultado.length === 0) {
    return new Response(JSON.stringify({
      error: 'Tarea no encontrada',
    }), { status: 404 });
  }

  return new Response(null, { status: 204 });
};
