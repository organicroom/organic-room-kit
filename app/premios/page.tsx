import SkyBackground from "@/components/SkyBackground";
import Premios from "./Premios";

export const metadata = { title: "Premios · Organic Room" };

export default function PremiosPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[40px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <Premios />
    </main>
  );
}
