import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL("https://yusufsaka.dev"),
  title: "Yusuf Saka — Software Engineer in Abuja",
  description: "Cloud platforms, AI assistants, commerce and engineering research by Yusuf Saka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-swiss-bg text-swiss-charcoal min-h-screen flex flex-col">
        <main className="flex-1 w-full">{children}</main>
      </body>
    </html>
  );
}
