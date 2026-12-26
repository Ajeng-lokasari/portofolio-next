import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://portofolio-next-ajeng-lokasari.vercel.app"),
  title: {
    default: "Ajeng Candra Lokasari | Portofolio",
    template: "%s | Ajeng Candra Lokasari",
  },
  description:
    "Portofolio Ajeng Candra Lokasari, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
  openGraph: {
    title: "Ajeng Candra Lokasari | Portofolio",
    description:
      "Portofolio Ajeng Candra Lokasari, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
    url: "/",
    siteName: "Portofolio Ajeng Candra Lokasari",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}