import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  // tu lógica aquí
  if (req.auth == null) {
    return NextResponse.redirect(new URL("/", req.url));
  } else {
    return NextResponse.next();
  }
});

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|$).*)"],
};
