"use server";

import { getUserId } from "@/lib/get-user";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createCategory(name: string) {
  const userId = await getUserId();
  if (!name.trim()) {
    throw new Error("El nombre de la categoría no puede estar vacío");
  }

  const category = await prisma.category.create({
    data: {
      name,
      userId,
    },
  });
  revalidatePath("/dashboard");

  return category;
}
