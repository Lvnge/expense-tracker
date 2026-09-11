import { getUserId } from "@/lib/get-user";
import { prisma } from "@/lib/db";
import WalletForm from "@/components/wallet-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CardholderIcon } from "@phosphor-icons/react/ssr";

export default async function WalletsPage() {
  const userId = await getUserId();

  const wallets = await prisma.wallet.findMany({
    where: { userId },
  });
  return (
    <div className="flex flex-col gap-6">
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
    </div>
  );
}
