"use client";

import * as React from "react";
import { CalendarIcon } from "@phosphor-icons/react";
import { es } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect } from "@/components/ui/native-select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { createTransaction } from "@/server/services/transaction-service";
import { TransactionType } from "@/generated/prisma/enums";
import { Wallet, Category } from "@/generated/prisma/client";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export function CreateTransaction({
  wallets,
  categories,
}: {
  wallets: Wallet[];
  categories: Category[];
}) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(formatDate(date));
  const [amount, setAmount] = React.useState(0);
  const [type, setType] = React.useState<TransactionType>(
    TransactionType.EXPENSE,
  );
  const [walletId, setWalletId] = React.useState(wallets[0].id);
  const [categoryId, setCategoryId] = React.useState(categories[0].id);
  const [description, setDescription] = React.useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createTransaction(
      amount,
      type,
      walletId,
      categoryId,
      description,
      date,
    );
  }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <h2 className="text-md font-semibold mt-8 mb-2">Crear transacción</h2>
      <Field className="mx-auto">
        {/*Seleccionador de monto*/}
        <FieldLabel htmlFor="block-end-input">Monto</FieldLabel>
        <InputGroup className="h-auto">
          <InputGroupInput
            id="block-end-input"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Ingresar monto"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>MXN</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        {/*Seleccionador de tipo*/}
        <FieldLabel htmlFor="type-required">Tipo</FieldLabel>
        <NativeSelect
          value={type}
          onChange={(e) => setType(e.target.value as TransactionType)}
        >
          <option value="EXPENSE">Gasto</option>
          <option value="INCOME">Ingreso</option>
        </NativeSelect>
        {/*Seleccionador de categoría*/}
        <FieldLabel htmlFor="category-required">Categoría</FieldLabel>
        <NativeSelect
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </NativeSelect>
        {/*Seleccionador de wallet*/}
        <FieldLabel htmlFor="wallet-required">Wallet</FieldLabel>
        <NativeSelect
          value={walletId}
          onChange={(e) => setWalletId(e.target.value)}
        >
          {wallets.map((wallet) => (
            <option key={wallet.id} value={wallet.id}>
              {wallet.name}
            </option>
          ))}
        </NativeSelect>
        {/*Seleccionador de fecha*/}
        <FieldLabel htmlFor="date-required">Fecha de transacción</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="date-required"
            value={value}
            placeholder=""
            onChange={(e) => {
              const date = new Date(e.target.value);
              setValue(e.target.value);
              if (isValidDate(date)) {
                setDate(date);
                setMonth(date);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setOpen(true);
              }
            }}
          />
          <InputGroupAddon align="inline-end">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  <InputGroupButton
                    id="date-picker"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Seleccionar fecha"
                  >
                    <CalendarIcon />
                    <span className="sr-only">Seleccionar fecha</span>
                  </InputGroupButton>
                }
              />
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="end"
                alignOffset={-8}
                sideOffset={10}
              >
                <Calendar
                  mode="single"
                  selected={date}
                  month={month}
                  onMonthChange={setMonth}
                  locale={es}
                  onSelect={(date) => {
                    setDate(date);
                    setValue(formatDate(date));
                    setOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          </InputGroupAddon>
        </InputGroup>
        {/*Area de texto de descripcion*/}
        <FieldLabel htmlFor="description-required">Descripción</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="description-required"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ingresar descripción"
          />
        </InputGroup>
      </Field>
      <Button type="submit">Crear transacción</Button>
    </form>
  );
}

export default CreateTransaction;
