import SkyBackground from "@/components/SkyBackground";
import Bienvenida from "./Bienvenida";

export const metadata = { title: "Bienvenida · Organic Room" };

export default function RegistroPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[32px] pt-[56px]">
      <SkyBackground variante="anillo" oscuridad={0.3} />
      <Bienvenida />
    </main>
  );
}
