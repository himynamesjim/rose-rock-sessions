import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rose Rock Sessions",
  description: "Intimate live sessions from Oklahoma's finest songwriters and artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
