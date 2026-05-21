import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PITWALL | F1 KINETIC PRECISION",
  description: "Advanced Formula 1 Statistics and Analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&family=Space+Grotesk:wght@300..700&family=Inter:wght@100..900&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="bg-background text-on-background font-body selection:bg-primary-container selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

