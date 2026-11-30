import SkyBackground from "@/components/SkyBackground";
import ConfigurarSemana from "./ConfigurarSemana";

export const metadata = { title: "Configura tu semana · Organic Room" };

export default function ConfigurarPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[40px] pt-[38px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <ConfigurarSemana />
    </main>
  );
}
