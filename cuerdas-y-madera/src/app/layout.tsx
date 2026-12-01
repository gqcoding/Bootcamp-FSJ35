import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cuerdas & Madera | Instrumentos musicales",
  description: "Encuentra tu próximo sonido. Instrumentos musicales para crear sin límites."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
