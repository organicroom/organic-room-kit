import SkyBackground from "@/components/SkyBackground";
import Avisos from "./Avisos";

export const metadata = { title: "Avisos · Organic Room" };

export default function AvisosPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[40px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <Avisos />
    </main>
  );
}
