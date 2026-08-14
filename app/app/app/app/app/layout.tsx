import "./globals.css";

export const metadata = {
  title: "Nostalgia Music",
  description: "A nostalgic music experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
