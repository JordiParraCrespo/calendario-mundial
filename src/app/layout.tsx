import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calendario Mundial 2026 · Selección Española",
  description:
    "Sigue a La Roja en la Copa Mundial de la FIFA 2026™: próximo partido, cuenta atrás en directo, vista de calendario y añade los partidos a tu calendario con un clic.",
  keywords: [
    "España",
    "Selección Española",
    "La Roja",
    "Mundial 2026",
    "Copa del Mundo",
    "calendario",
    "partidos",
    "cuenta atrás",
  ],
  authors: [{ name: "Calendario Mundial" }],
  openGraph: {
    title: "Calendario Mundial 2026 · Selección Española",
    description:
      "Próximo partido, cuenta atrás en directo y calendario de La Roja en el Mundial 2026.",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1A3F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
