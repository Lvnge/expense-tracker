"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

const LogoutButton = () => (
  <>
    <Button onClick={() => signOut()}>Cerrar sesión</Button>
  </>
);

export default LogoutButton;
