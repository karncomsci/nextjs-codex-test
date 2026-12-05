import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explore attractions",
  description: "Discover landmarks and destinations around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
