"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { WalletType } from "@/generated/prisma/enums";
import { getUserId } from "@/lib/get-user";

export async function createWallet(name: string, type: WalletType) {
  const userId = await getUserId();

  if (!name.trim()) {
    throw new Error("El nombre de la categoría no puede estar vacío");
  }

  const wallet = await prisma.wallet.create({
    data: {
      name,
      type,
      userId,
    },
  });
  revalidatePath("/dashboard");

  return wallet;
}
