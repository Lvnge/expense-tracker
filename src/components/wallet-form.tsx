"use client";

import { useState } from "react";
import { createWallet } from "@/server/services/wallet-service";
import { Button } from "@/components/ui/button";
import { WalletType } from "@/generated/prisma/enums";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Label } from "@/components/ui/label";

export default function WalletForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState<WalletType>("CASH");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createWallet(name, type);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <h2 className="text-md font-semibold mt-8 mb-2">Crear wallet</h2>
      <Label htmlFor="name">Nombre</Label>
      <Input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre (ej. Efectivo, Débito, Crédito)"
        className="border rounded px-3 py-2"
        required
      />
      <Label htmlFor="type">Tipo</Label>
      <NativeSelect
        id="type"
        value={type}
        onChange={(e) => setType(e.target.value as WalletType)}
      >
        <option value="CASH">Efectivo</option>
        <option value="DEBIT">Débito</option>
        <option value="CREDIT">Crédito</option>
      </NativeSelect>
      <Button type="submit">Crear wallet</Button>
    </form>
  );
}
