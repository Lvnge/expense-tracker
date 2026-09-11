"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { TransactionType } from "@/generated/prisma/enums";
import { getUserId } from "@/lib/get-user";

export async function createTransaction(
  amount: number,
  type: TransactionType,
  walletId: string,
  categoryId: string,
  description?: string,
  date?: Date,
) {
  const userId = await getUserId();
  const wallet = await prisma.wallet.findUnique({
    where: { id: walletId },
  });

  if (!wallet || wallet.userId !== userId) {
    throw new Error("Wallet no válido");
  }

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });

  if (!category || category.userId !== userId) {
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
