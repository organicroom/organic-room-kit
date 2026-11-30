import SkyBackground from "@/components/SkyBackground";
import Personaliza from "./Personaliza";

export const metadata = { title: "Personaliza tu consulta · Organic Room" };

export default function PersonalizaPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[110px] pt-[54px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <Personaliza />
    </main>
  );
}
