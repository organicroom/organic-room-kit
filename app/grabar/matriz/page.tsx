import SkyBackground from "@/components/SkyBackground";
import MatrizAngulos from "./MatrizAngulos";

export const metadata = { title: "Matriz de ángulos · Organic Room" };

export default function MatrizPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[38px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      <MatrizAngulos />
    </main>
  );
}
