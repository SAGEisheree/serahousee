import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serahouse. | One Source of Truth",
  description: "Marketplace stock shipped from one source of truth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col stack-sans-notch">{children}</body>
    </html>
  );
}
