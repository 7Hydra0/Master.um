import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Master.um",
  description: "Rede social comunitária",
  icons: { icon: "/master-logo.gif" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
