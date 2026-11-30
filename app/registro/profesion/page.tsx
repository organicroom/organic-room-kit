import SkyBackground from "@/components/SkyBackground";
import Profesion from "./Profesion";

export const metadata = { title: "Tu profesión · Organic Room" };

export default function ProfesionPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[54px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <Profesion />
    </main>
  );
}
