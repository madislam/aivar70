import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aivar saab 70",
  description:
    "Kutse Aivari 70. sünnipäeva tähistamisele Lemmerga talus, Võigastes.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="et">
      <body>{children}</body>
    </html>
  );
}
