import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Figtree, Inter } from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${inter.variable}`}
      suppressHydrationWarning={true}
    >
      <body className="min-h-full flex flex-col typeset typeset-docs">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
