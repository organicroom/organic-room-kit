import { Suspense } from "react";
import Camara from "./Camara";

export const metadata = { title: "Cámara · Organic Room" };

export default function CamaraPage() {
  // useSearchParams (el tema elegido en la matriz) necesita ir dentro de Suspense
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-[#0B1433]" />}>
      <Camara />
    </Suspense>
  );
}
