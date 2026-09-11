"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createCategory(name: string) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("No autorizado: no hay sesión activa");
  }
  if (!name.trim()) {
    throw new Error("El nombre de la categoría no puede estar vacío");
  }

  const category = await prisma.category.create({
    data: {
      name,
      userId: session.user.id,
    },
  });
  revalidatePath("/dashboard");

  return category;
}
