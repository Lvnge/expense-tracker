import { auth } from "@/auth";

export async function getUserId() {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("No autorizado: no hay sesión activa");
  }

  return session.user.id;
}
