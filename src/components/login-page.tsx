"use client";

import { signIn } from "next-auth/react";
import { Button } from "./ui/button";
import { FieldDescription } from "./ui/field";
import Image from "next/image";
import Logo from "../../public/logo.svg";
import { GoogleLogoIcon } from "@phosphor-icons/react";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm">
        {/* Tarjeta principal */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 rounded-2xl border border-border/60 bg-background/80 px-8 py-10 shadow-lg shadow-black/5 backdrop-blur-sm">
          {/* Logo + nombre */}
          <div className="flex flex-col items-center">
            <Image
              src={Logo}
              alt="Logo"
              width={140}
              height={140}
              loading="eager"
            />

            <p className="text-2xl font-bold tracking-tight text-foreground">
              sl-arca
            </p>

            {/* Línea decorativa con el color del logo */}
            <div
              className="h-0.5 w-12 rounded-full"
              style={{ backgroundColor: "#c8b6ff" }}
            />
          </div>

          {/* Espaciado */}
          <div className="mt-6" />

          {/* Mensaje de bienvenida */}
          <div className="space-y-3 text-center">
            <h1 className="text-2xl font-bold text-foreground">Bienvenido/a</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Registra tus ingresos y gastos, establece metas de ahorro y
              visualiza tu progreso financiero de forma clara y sencilla.
            </p>
          </div>

          {/* Espaciado */}
          <div className="mt-8" />

          {/* Botón de Google */}
          <Button
            variant="outline"
            type="button"
            onClick={() => signIn("google")}
            className="h-12 w-full gap-3 font-medium transition-colors hover:border-[#c8b6ff] hover:bg-[#c8b6ff]/8"
          >
            <GoogleLogoIcon size={20} className="shrink-0" aria-hidden="true" />
            <span>Continuar con Google</span>
          </Button>

          {/* Espaciado */}
          <div className="mt-8" />

          <FieldDescription className="text-center text-xs text-muted-foreground/70">
            Comienza ahora, es gratis, fácil y seguro.
          </FieldDescription>
        </div>

        {/* Footer */}
        <p className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-center text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Román Montes · Hecho con 💜
        </p>
      </div>
    </div>
  );
}
