import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weather Nerd",
  description: "Browse European cities and check their weather forecasts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
