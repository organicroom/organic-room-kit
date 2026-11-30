import { Suspense } from "react";
import SkyBackground from "@/components/SkyBackground";
import Aprender from "./Aprender";

export const metadata = { title: "Aprender · Organic Room" };

export default function AprenderPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[36px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />
      {/* useSearchParams (para abrir directo en Herramientas) necesita Suspense */}
      <Suspense fallback={null}>
        <Aprender />
      </Suspense>
    </main>
  );
}
