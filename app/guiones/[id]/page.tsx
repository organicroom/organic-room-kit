import { notFound } from "next/navigation";
import SkyBackground from "@/components/SkyBackground";
import { buscarContenido, contenidos } from "@/lib/mock/contenidos";
import EditorGuion from "./EditorGuion";

export function generateStaticParams() {
  return contenidos.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = buscarContenido(id);
  return { title: c ? `${c.titulo} · Organic Room` : "Guion · Organic Room" };
}

export default async function EditorGuionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contenido = buscarContenido(id);
  if (!contenido) notFound();

  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[200px] pt-[38px]">
      <SkyBackground variante="anillo" oscuridad={0.55} />
      <EditorGuion contenido={contenido} />
    </main>
  );
}
