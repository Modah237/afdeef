import type { Metadata } from "next";
import "./globals.css";
import "./home.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://afdeef.org"),
  icons: { icon: "/images/logo_icon.png", apple: "/images/logo_icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr-CM" className="h-full">
      <body className="min-h-full flex flex-col antialiased selection:bg-blue-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
