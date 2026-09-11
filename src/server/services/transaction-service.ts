"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { TransactionType } from "@/generated/prisma/enums";

export async function createTransaction(
  amount: number,
  type: TransactionType,
  walletId: string,
  categoryId: string,
  description?: string,
  date?: Date,
) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("No autorizado: no hay sesión activa");
  }

  const wallet = await prisma.wallet.findUnique({
    where: { id: walletId },
  });

  if (!wallet || wallet.userId !== session.user.id) {
    throw new Error("Wallet no válido");
  }

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });

  if (!category || category.userId !== session.user.id) {
    throw new Error("Categoría no válida");
  }

  const transaction = await prisma.transaction.create({
    data: {
      amount,
      type,
      walletId,
      categoryId,
      description,
      ...(date && { date }),
    },
  });

  revalidatePath("/dashboard");

  return {
    ...transaction,
    amount: transaction.amount.toNumber(),
  };
}
