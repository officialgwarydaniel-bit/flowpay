import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FlowPay — Payments made beautifully simple",
  description:
    "A modern fintech landing page inspired by contemporary payment platforms.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
