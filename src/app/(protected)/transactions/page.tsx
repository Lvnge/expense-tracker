import { prisma } from "@/lib/db";
import { getUserId } from "@/lib/get-user";
import TransactionForm from "@/components/transaction-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function TransactionsPage() {
  const userId = await getUserId();
  const wallets = await prisma.wallet.findMany({
    where: { userId },
  });
  const categories = await prisma.category.findMany({
    where: { userId },
  });
  const transactions = await prisma.transaction.findMany({
    where: { wallet: { userId } },
    include: {
      wallet: true,
      category: true,
    },
  });
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Transacciones</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <TransactionForm wallets={wallets} categories={categories} />
          <div className="flex flex-col gap-2">
            <p>Tus Transacciones</p>
            {transactions.map((transaction) => (
              <div key={transaction.id} className="border rounded px-3 py-2">
                {transaction.type} - ${transaction.amount.toNumber()} -
                {transaction.description} - {transaction.wallet.name} -{" "}
                {transaction.category.name} -
                {transaction.date.toLocaleDateString()}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
