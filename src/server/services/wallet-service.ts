"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { WalletType } from "@/generated/prisma/enums";

export async function createWallet(name: string, type: WalletType) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("No autorizado: no hay sesión activa");
  }
  if (!name.trim()) {
    throw new Error("El nombre de la categoría no puede estar vacío");
  }

  const wallet = await prisma.wallet.create({
    data: {
      name,
      type,
      userId: session.user.id,
    },
  });
  revalidatePath("/dashboard");

  return wallet;
}
