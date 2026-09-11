"use client";

import { useState } from "react";
import { createCategory } from "@/server/services/category-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CategoryForm() {
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createCategory(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <h2 className="text-md font-semibold mt-8 mb-2">Crear categoría</h2>
      <Input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre (ej. Comida)"
        className="border rounded px-3 py-2"
        required
      />

      <Button type="submit">Crear categoría</Button>
    </form>
  );
}
