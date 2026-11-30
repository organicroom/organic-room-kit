import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import JarvisButton from "@/components/JarvisButton";
import JarvisProvider from "@/components/jarvis/JarvisProvider";
import RegistrarServiceWorker from "@/components/RegistrarServiceWorker";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Organic Room",
  description: "Convierte la creación de contenido en un hábito semanal.",
  applicationName: "Organic Room",
  // iPhone: nombre y aspecto al abrirla desde la pantalla de inicio
  appleWebApp: { capable: true, title: "Organic Room", statusBarStyle: "black" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#071233",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">
        <JarvisProvider>
          {children}
          <JarvisButton />
          <BottomNav />
        </JarvisProvider>
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
