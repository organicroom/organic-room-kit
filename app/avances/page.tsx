import SkyBackground from "@/components/SkyBackground";
import Avances from "./Avances";

export const metadata = { title: "Avances · Organic Room" };

export default function AvancesPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[40px]">
      <SkyBackground variante="anillo" oscuridad={0.3} />
      <Avances />
    </main>
  );
}
