import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import WalletForm from "@/components/wallet-form";
import CategoryForm from "@/components/category-form";
import LogoutButton from "@/components/logout-button";
import TransactionForm from "@/components/transaction-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CardholderIcon } from "@phosphor-icons/react/ssr";
export default async function DashboardPage() {
  const session = await auth();

  const wallets = await prisma.wallet.findMany({
    where: { userId: session?.user?.id },
  });
  const categories = await prisma.category.findMany({
    where: { userId: session?.user?.id },
  });
  const transactions = await prisma.transaction.findMany({
    where: { wallet: { userId: session?.user?.id } },
    include: {
      wallet: true,
      category: true,
    },
  });
  return (
    <>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <LogoutButton />
        </div>
        <div className="flex flex-col gap-6 w-1/2">
          <Card>
            <CardHeader className="flex flex-row">
              <CardTitle>Wallets</CardTitle>
              <CardholderIcon size={20} />
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <WalletForm />
              <div className="flex flex-col gap-2">
                <p>Tus Wallets</p>
                {wallets.map((wallet) => (
                  <div key={wallet.id} className="border rounded px-3 py-2">
                    {wallet.name} — {wallet.type}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Categorias</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <CategoryForm />
                <div className="flex flex-col gap-2">
                  <p>Tus Categorias</p>
                  {categories.map((category) => (
                    <div key={category.id} className="border rounded px-3 py-2">
                      {category.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Transacciones</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <TransactionForm wallets={wallets} categories={categories} />
              <div className="flex flex-col gap-2">
                <p>Tus Transacciones</p>
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="border rounded px-3 py-2"
                  >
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
      </div>
    </>
  );
}
