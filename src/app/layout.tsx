import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Miniature Archive",
  description: "A personal archive of painted tabletop miniatures."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
