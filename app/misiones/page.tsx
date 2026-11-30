import SkyBackground from "@/components/SkyBackground";
import Misiones from "./Misiones";

export const metadata = { title: "Misiones · Organic Room" };

export default function MisionesPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[40px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <Misiones />
    </main>
  );
}
